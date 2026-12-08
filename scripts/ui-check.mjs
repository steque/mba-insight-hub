#!/usr/bin/env node
/**
 * 浏览器交互冒烟测试
 * 前置：npm run build
 * 用法：npm run test:ui
 * 说明：playwright-core 不自带浏览器，脚本会自动查找本机 Edge / Chrome；
 *       也可通过环境变量 BROWSER_PATH 指定浏览器可执行文件。
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4175;
const base = `http://localhost:${PORT}/mba-insight-hub/`;

const candidates = [
  process.env.BROWSER_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/microsoft-edge',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.error('未找到本机 Edge/Chrome。可通过环境变量 BROWSER_PATH 指定浏览器可执行文件路径。');
  process.exit(1);
}
if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
  console.error('未找到 dist/index.html，请先执行 npm run build');
  process.exit(1);
}

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const server = spawn(npmCmd, ['run', 'preview', '--', '--port', String(PORT), '--strictPort'], {
  cwd: root,
  stdio: 'ignore',
  shell: process.platform === 'win32'
});

const results = [];
const consoleErrors = [];
const check = (name, ok, extra = '') => results.push({ name, ok, extra });

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      if ((await fetch(base, { method: 'HEAD' })).ok) return;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('预览服务器启动超时');
}

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ executablePath, headless: true });

  /* ---------------- 桌面端 ---------------- */
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 }, locale: 'zh-CN' });
  const page = await desktop.newPage();
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`[desktop] ${m.text()}`); });
  page.on('pageerror', (e) => consoleErrors.push(`[desktop pageerror] ${e.message}`));

  await page.goto(base + 'index.html', { waitUntil: 'networkidle' });
  check('首页只有一个 H1', (await page.locator('h1').count()) === 1);
  check('首页八个知识领域卡', (await page.locator('.domain-card').count()) === 8, String(await page.locator('.domain-card').count()));

  await page.click('#theme-toggle');
  const themeAfter = await page.evaluate(() => document.documentElement.dataset.theme);
  check('主题切换为深色', themeAfter === 'dark', themeAfter);
  await page.reload({ waitUntil: 'networkidle' });
  const themeReload = await page.evaluate(() => document.documentElement.dataset.theme);
  check('主题偏好持久化', themeReload === 'dark', themeReload);
  await page.click('#theme-toggle');

  await page.click('#search-open');
  await page.fill('#search-input', '波特五力');
  await page.waitForTimeout(500);
  check('搜索弹窗返回结果', (await page.locator('#search-results .search-result').count()) > 0);
  await page.keyboard.press('Escape');

  await page.goto(base + 'search.html?q=' + encodeURIComponent('波特五力'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const countText = await page.locator('#search-page-count').innerText();
  check('搜索结果页计数与结果', /找到\s*\d+\s*条/.test(countText) && (await page.locator('#search-page-results .search-result').count()) > 0, countText);
  await page.fill('#search-page-input', '财务报表');
  await page.waitForTimeout(500);
  check('搜索页输入实时更新', (await page.locator('#search-page-results .search-result').count()) > 0);

  await page.goto(base + 'strategy.html', { waitUntil: 'networkidle' });
  const chips = page.locator('.filter-chips .chip[data-filter]');
  let filterOk = false;
  let filterInfo = '未找到可验证的标签';
  for (let i = 1; i < (await chips.count()); i++) {
    const tag = await chips.nth(i).getAttribute('data-filter');
    const total = await page.locator('#article-list .article-card').count();
    const match = await page.evaluate((t) => {
      return [...document.querySelectorAll('#article-list .article-card')]
        .filter((el) => (el.dataset.tags || '').split(',').includes(t)).length;
    }, tag);
    if (match > 0 && match < total) {
      await chips.nth(i).click();
      await page.waitForTimeout(200);
      const shown = await page.locator('#article-list .article-card:not(.hidden-by-filter)').count();
      filterOk = shown === match;
      filterInfo = `${tag}: 显示 ${shown} / 预期 ${match}`;
      break;
    }
  }
  check('分类标签筛选生效', filterOk, filterInfo);

  await page.goto(base + 'articles/porter-five-forces.html', { waitUntil: 'networkidle' });
  check('文章目录存在', (await page.locator('.toc a[data-toc]').count()) > 0);
  check('面包屑导航存在', (await page.locator('.breadcrumbs a').count()) >= 2);
  await page.evaluate(() => window.scrollTo(0, 1200));
  await page.waitForTimeout(400);
  const progress = await page.evaluate(() => {
    const bar = document.querySelector('#reading-progress span');
    return bar ? parseFloat(getComputedStyle(bar).width) : 0;
  });
  check('阅读进度条更新', progress > 0, `${Math.round(progress)}px`);
  check('返回顶部按钮出现', await page.evaluate(() => document.getElementById('back-top').classList.contains('show')));
  check('打印按钮存在', (await page.locator('#print-article').count()) === 1);
  check('上一篇 / 下一篇存在', (await page.locator('.pager a').count()) >= 1);
  check('相关文章推荐存在', (await page.locator('.related-section .article-card').count()) > 0);

  await page.goto(base + 'books.html', { waitUntil: 'networkidle' });
  const bookTotal = await page.locator('.book-card').count();
  const bookChips = page.locator('[data-domain-filter]');
  let bookFilterOk = false;
  let bookInfo = `${bookTotal} 本书 / ${await bookChips.count()} 个筛选项`;
  for (let i = 1; i < (await bookChips.count()); i++) {
    const key = await bookChips.nth(i).getAttribute('data-domain-filter');
    await bookChips.nth(i).click();
    await page.waitForTimeout(200);
    const visible = await page.locator('.book-card:not(.hidden-by-filter)').count();
    if (visible > 0 && visible < bookTotal) {
      bookFilterOk = true;
      bookInfo = `${key}: ${visible}/${bookTotal}`;
      break;
    }
  }
  check('书籍领域筛选生效', bookFilterOk, bookInfo);

  const noDeskScroll = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  check('桌面端无横向滚动', noDeskScroll);
  await desktop.close();

  /* ---------------- 移动端 ---------------- */
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'zh-CN'
  });
  const mPage = await mobile.newPage();
  mPage.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(`[mobile] ${m.text()}`); });
  mPage.on('pageerror', (e) => consoleErrors.push(`[mobile pageerror] ${e.message}`));

  for (const p of ['index.html', 'articles/porter-five-forces.html', 'books.html', 'roadmap.html', 'strategy.html', 'search.html?q=战略']) {
    await mPage.goto(base + p, { waitUntil: 'networkidle' });
    const m = await mPage.evaluate(() => ({ iw: window.innerWidth, sw: document.documentElement.scrollWidth }));
    check(`移动端布局宽度正常 ${p}`, m.sw <= m.iw + 1 && m.iw <= 391, `${m.sw}/${m.iw}`);
  }

  await mPage.goto(base + 'index.html', { waitUntil: 'networkidle' });
  const actions = await mPage.evaluate(() => {
    const r = document.querySelector('.header-actions').getBoundingClientRect();
    return { right: r.right, iw: window.innerWidth };
  });
  check('移动端头部按钮靠右', actions.iw - actions.right <= 20, `右侧留白 ${Math.round(actions.iw - actions.right)}px`);
  await mPage.click('#menu-open');
  await mPage.waitForTimeout(300);
  check('移动菜单可打开', await mPage.evaluate(() => document.getElementById('mobile-menu').classList.contains('open')));
  const menuLink = await mPage.locator('#mobile-menu .m-nav-link').first().getAttribute('href');
  check('移动菜单链接包含 base', !!menuLink && menuLink.startsWith('/mba-insight-hub/'), menuLink);
  await mPage.click('#menu-close');

  await mPage.click('#search-open');
  await mPage.fill('#search-input', '现金流');
  await mPage.waitForTimeout(500);
  check('移动端搜索返回结果', (await mPage.locator('#search-results .search-result').count()) > 0);
  await mobile.close();

  check('浏览器控制台无错误', consoleErrors.length === 0, consoleErrors.slice(0, 5).join(' | '));
} finally {
  if (browser) await browser.close().catch(() => {});
  server.kill();
}

let failed = 0;
for (const r of results) {
  console.log(`${r.ok ? 'PASS' : 'FAIL'} ${r.name}${r.extra ? ' — ' + r.extra : ''}`);
  if (!r.ok) failed += 1;
}
console.log(`\n${results.length - failed}/${results.length} 项通过`);
if (failed) process.exit(1);