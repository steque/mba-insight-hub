import { site } from '../data/site.js';
import { esc } from '../components/shared.mjs';
import { header } from '../components/header.mjs';
import { footer } from '../components/footer.mjs';

const themeBoot = `(function(){try{var t=localStorage.getItem('mih-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export function baseLayout(u, opts) {
  const {
    title,
    description,
    path,
    page = 'default',
    bodyClass = '',
    content,
    assets,
    base,
    ogType = 'website',
    ogImage = 'assets/images/og-cover.jpg',
    jsonLd = null,
    activeNav = ''
  } = opts;
  const fullTitle = path === 'index.html' ? `${site.name} · ${site.slogan}` : `${title} | ${site.name}`;
  const canonical = site.url + path;
  const assetLinks = [
    ...assets.styles.map((s) => `<link rel="stylesheet" href="${base + s}">`),
    ...assets.scripts.map((s) => `<script type="module" src="${base + s}"></script>`)
  ].join('\n  ');
  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="${esc(site.author)}">
  <meta name="theme-color" content="#10243A">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" type="image/svg+xml" href="${u('favicon.svg')}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url + ogImage}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary_large_image">
  <script>${themeBoot}</script>
  <script>window.__SITE__=${JSON.stringify({ base, page, searchIndex: base + 'search-index.json' })};</script>
  ${assetLinks}
  ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body class="${bodyClass}" data-page="${page}">
${header(u, activeNav)}
<main id="main">
${content}
</main>
${footer(u)}
</body>
</html>`;
}