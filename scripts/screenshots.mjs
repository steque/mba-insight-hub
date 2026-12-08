#!/usr/bin/env node
/**
 * 真实网页截图
 * 前置：npm run build
 * 用法：npm run screenshots
 * 说明：playwright-core 不自带浏览器，脚本会自动查找本机 Edge / Chrome。
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'docs', 'screenshots');
const PORT = 4173;
const origin = `http://localhost:${PORT}`;
const baseUrl = `${origin}/mba-insight-hub/`;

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

function findBrowser() {
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(baseUrl, { method: 'HEAD' });
      if (res.ok) return true;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('预览服务器启动超时');
}

function startServer() {
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const child = spawn(npmCmd, ['run', 'preview', '--', '--port', String(PORT), '--strictPort'], {
    cwd: root,
    stdio: 'ignore',
    shell: process.platform === 'win32'
  });
  return child;
}

async function main() {
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) {
    throw new Error('未找到 dist/index.html，请先执行 npm run build');
  }
  fs.mkdirSync(outDir, { recursive: true });

  const executablePath = findBrowser();
  if (!executablePath) {
    throw new Error('未找到本机 Edge/Chrome。可通过环境变量 BROWSER_PATH 指定浏览器可执行文件路径。');
  }
  console.log(`使用浏览器：${executablePath}`);

  const server = startServer();
  let browser;
  try {
    await waitForServer();
    browser = await chromium.launch({ executablePath, headless: true });

    const desktop = await browser.newContext({
      viewport: { width: 1440, height: 960 },
      deviceScaleFactor: 1.5,
      locale: 'zh-CN'
    });
    const page = await desktop.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') console.warn('[console]', msg.text());
    });
    page.on('pageerror', (e) => console.warn('[pageerror]', e.message));

    const shots = [
      { file: 'desktop-home.png', url: `${baseUrl}index.html`, scroll: 0 },
      { file: 'desktop-article.png', url: `${baseUrl}articles/porter-five-forces.html`, scroll: 0 },
      { file: 'desktop-library.png', url: `${baseUrl}books.html`, scroll: 0 },
      { file: 'desktop-roadmap.png', url: `${baseUrl}roadmap.html`, scroll: 0 }
    ];

    for (const shot of shots) {
      await page.goto(shot.url, { waitUntil: 'networkidle' });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, shot.file) });
      console.log(`✓ ${shot.file}`);
    }

    // 文章详情页向下滚动一屏，展示正文排版与目录
    await page.goto(shots[1].url, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outDir, 'desktop-article-body.png') });
    console.log('✓ desktop-article-body.png');

    await desktop.close();

    const mobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      locale: 'zh-CN'
    });
    const mPage = await mobile.newPage();
    mPage.on('console', (msg) => {
      if (msg.type() === 'error') console.warn('[mobile console]', msg.text());
    });

    await mPage.goto(`${baseUrl}index.html`, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(800);
    await mPage.screenshot({ path: path.join(outDir, 'mobile-home.png') });
    console.log('✓ mobile-home.png');

    // 打开移动端菜单，验证汉堡菜单
    const toggle = mPage.locator('#menu-open').first();
    if (await toggle.count()) {
      await toggle.click();
      await mPage.waitForTimeout(500);
      await mPage.screenshot({ path: path.join(outDir, 'mobile-menu.png') });
      console.log('✓ mobile-menu.png');
    }

    await mPage.goto(`${baseUrl}articles/business-model-canvas.html`, { waitUntil: 'networkidle' });
    await mPage.waitForTimeout(600);
    await mPage.screenshot({ path: path.join(outDir, 'mobile-article.png') });
    console.log('✓ mobile-article.png');

    await mobile.close();
  } finally {
    if (browser) await browser.close().catch(() => {});
    server.kill();
  }
}

main().catch((e) => {
  console.error('截图失败：', e.message);
  process.exit(1);
});