#!/usr/bin/env node
/**
 * 全站静态质量检查
 * 用法：npm run build && npm run qa
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const base = '/mba-insight-hub/';
const siteUrl = 'https://yuxinrun.github.io/mba-insight-hub/';

const errors = [];
const warnings = [];
const stats = { html: 0, links: 0, images: 0, svgs: 0 };

const err = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

if (!fs.existsSync(dist)) {
  console.error('未找到 dist/，请先运行 npm run build');
  process.exit(1);
}

const files = walk(dist);
const rel = (f) => path.relative(dist, f).split(path.sep).join('/');
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const fileSet = new Set(files.map(rel));

/** 把站内 URL 映射为 dist 内文件 */
function resolveInternal(url) {
  let u = url.split('#')[0].split('?')[0];
  if (u.startsWith(base)) u = u.slice(base.length);
  else if (u.startsWith('/')) u = u.slice(1);
  else return null; // 相对链接不做严格校验
  if (u === '' || u.endsWith('/')) u += 'index.html';
  return u;
}

/* ---------------- 1. 页面基础信息 ---------------- */
for (const file of htmlFiles) {
  stats.html += 1;
  const name = rel(file);
  const html = fs.readFileSync(file, 'utf8');

  if (!/<title>[^<]{6,}<\/title>/i.test(html)) err(`${name}: 缺少有效 <title>`);
  if (!/<meta name="description" content="[^"]{20,}"/i.test(html)) err(`${name}: 缺少有效 meta description`);
  if (!/<link rel="canonical" href="https?:\/\//i.test(html)) err(`${name}: 缺少 canonical`);

  const h1s = [...html.matchAll(/<h1[\s>]/gi)].length;
  if (h1s !== 1) err(`${name}: H1 数量为 ${h1s}，应为 1`);

  if (/Lorem ipsum|TODO:|占位文字|待补充内容/i.test(html)) err(`${name}: 含占位文本`);

  /* 内部链接 */
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|#|data:)/i.test(url)) {
      if (/^http/i.test(url) && /<img[^>]+src="https?:/i.test(html)) {
        /* 图片外链单独在下面检查 */
      }
      continue;
    }
    if (!url.startsWith(base) && !url.startsWith('/')) continue;
    const target = resolveInternal(url);
    if (!target) continue;
    stats.links += 1;
    if (!fileSet.has(target)) err(`${name}: 死链 ${url} -> 缺少 ${target}`);
  }

  /* 图片 */
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    stats.images += 1;
    const src = (tag.match(/src="([^"]+)"/i) || [])[1] || '';
    if (/^https?:/i.test(src)) err(`${name}: 图片使用远程地址 ${src}`);
    if (!/\balt="/i.test(tag)) err(`${name}: 图片缺少 alt：${src}`);
    if (src.startsWith(base)) {
      const target = resolveInternal(src);
      if (!fileSet.has(target)) err(`${name}: 图片缺失 ${src}`);
    }
  }

  /* SVG */
  for (const m of html.matchAll(/<img\b[^>]*src="([^"]*\.svg)"/gi)) {
    stats.svgs += 1;
    const target = resolveInternal(m[1]);
    if (target && !fileSet.has(target)) err(`${name}: SVG 缺失 ${m[1]}`);
  }

  /* 结构化数据 */
  if (!/application\/ld\+json/i.test(html)) warn(`${name}: 未发现 JSON-LD`);
}

/* ---------------- 2. 必备页面 ---------------- */
const required = [
  'index.html', '404.html', 'about.html', 'books.html', 'roadmap.html', 'search.html',
  'cases.html', 'mba.html', 'emba.html', 'management.html', 'strategy.html',
  'finance.html', 'marketing.html', 'hr.html', 'leadership.html', 'operations.html',
  'entrepreneurship.html'
];
for (const p of required) if (!fileSet.has(p)) err(`缺少页面 ${p}`);

/* ---------------- 3. 必备资源 ---------------- */
const requiredAssets = [
  'favicon.svg', 'robots.txt', 'sitemap.xml', 'search-index.json', 'books.json',
  'assets/diagrams/swot.svg', 'assets/diagrams/porter-five-forces.svg',
  'assets/diagrams/dupont.svg', 'assets/diagrams/business-model-canvas.svg',
  'assets/images/hero-business-school.webp',
  'assets/templates/okr-template.csv'
];
for (const a of requiredAssets) if (!fileSet.has(a)) err(`缺少资源 ${a}`);

/* ---------------- 4. 搜索索引 ---------------- */
try {
  const index = JSON.parse(fs.readFileSync(path.join(dist, 'search-index.json'), 'utf8'));
  const entries = Array.isArray(index) ? index : index.items || [];
  if (entries.length < 35) err(`搜索索引条目过少：${entries.length}`);
  for (const item of entries) {
    const url = item.u || item.url || '';
    const target = resolveInternal(url);
    if (target && !fileSet.has(target)) err(`搜索索引指向不存在的页面：${url}`);
    if (!(item.t || item.title)) err('搜索索引存在缺少标题的条目');
  }
  console.log(`搜索索引：${entries.length} 条`);
} catch (e) {
  err(`搜索索引解析失败：${e.message}`);
}

/* ---------------- 5. sitemap ---------------- */
try {
  const xml = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length < 40) err(`sitemap 页面过少：${locs.length}`);
  for (const loc of locs) {
    const target = loc.replace(siteUrl, '').replace(/^\/+/, '') || 'index.html';
    if (!fileSet.has(target)) err(`sitemap 指向不存在的文件：${loc}`);
  }
  console.log(`sitemap：${locs.length} 条`);
} catch (e) {
  err(`sitemap 解析失败：${e.message}`);
}

/* ---------------- 6. 统计文章与图解 ---------------- */
const articleCount = htmlFiles.filter((f) => rel(f).startsWith('articles/')).length;
const diagramCount = files.filter((f) => rel(f).startsWith('assets/diagrams/') && f.endsWith('.svg')).length;
console.log(`页面：${stats.html} 个｜文章页：${articleCount} 篇｜图解：${diagramCount} 张`);
console.log(`检查链接：${stats.links} 个｜图片：${stats.images} 个`);

if (articleCount < 40) err(`文章页数量不足：${articleCount}`);
if (diagramCount < 16) err(`SVG 图解不足：${diagramCount}`);

/* ---------------- 输出 ---------------- */
if (warnings.length) {
  console.log(`\n提示（${warnings.length}）：`);
  for (const w of warnings.slice(0, 12)) console.log('  · ' + w);
  if (warnings.length > 12) console.log(`  … 另有 ${warnings.length - 12} 条`);
}

if (errors.length) {
  console.error(`\n发现 ${errors.length} 个问题：`);
  for (const e of errors) console.error('  ✗ ' + e);
  process.exit(1);
}

console.log('\n✓ QA 通过：页面、链接、图片、索引与 sitemap 均正常。');