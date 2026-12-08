import { site, nav } from '../data/site.js';
import { esc } from './shared.mjs';

const logoMark = `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
  <rect x="1.5" y="1.5" width="37" height="37" rx="7" fill="var(--navy)"/>
  <path d="M10 28V13.5l6.5 8 6.5-8V28" fill="none" stroke="#C6A56B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M27 13.5V28" stroke="#F7F8FA" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="30.5" cy="11" r="2" fill="#C6A56B"/>
</svg>`;

export function header(u, activePath = '') {
  const isActive = (p) => activePath === p || (p !== 'index.html' && activePath.startsWith(p.replace('.html', '')));
  const items = nav
    .map((item) => {
      if (item.children) {
        const sub = item.children
          .map(
            (c) =>
              `<a class="dropdown-item" href="${u(c.path)}"><span class="dropdown-label">${esc(c.label)}</span><span class="dropdown-desc">${esc(c.desc)}</span></a>`
          )
          .join('');
        const active = item.children.some((c) => isActive(c.path)) || isActive(item.path);
        return `<div class="nav-item has-dropdown${active ? ' active' : ''}">
          <button class="nav-link dropdown-toggle" aria-expanded="false" aria-haspopup="true">${esc(item.label)}<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
          <div class="dropdown" role="menu">${sub}</div>
        </div>`;
      }
      return `<div class="nav-item${isActive(item.path) ? ' active' : ''}"><a class="nav-link" href="${u(item.path)}">${esc(item.label)}</a></div>`;
    })
    .join('');

  const mobileItems = nav
    .map((item) => {
      if (item.children) {
        const sub = item.children
          .map((c) => `<a href="${u(c.path)}">${esc(c.label)}</a>`)
          .join('');
        return `<div class="m-nav-group"><button class="m-nav-toggle" aria-expanded="false">${esc(item.label)}<span class="m-caret" aria-hidden="true">＋</span></button><div class="m-nav-sub">${sub}</div></div>`;
      }
      return `<a class="m-nav-link" href="${u(item.path)}">${esc(item.label)}</a>`;
    })
    .join('');

  return `<a class="skip-link" href="#main">跳到主要内容</a>
<header class="site-header" id="site-header">
  <div class="header-inner container">
    <a class="brand" href="${u('index.html')}" aria-label="${esc(site.name)} 首页">
      ${logoMark}
      <span class="brand-text"><strong>${esc(site.name)}</strong><em>${esc(site.en)}</em></span>
    </a>
    <nav class="main-nav" aria-label="主导航">${items}</nav>
    <div class="header-actions">
      <button class="icon-btn" id="search-open" aria-label="搜索全站内容" title="搜索（快捷键 /）">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
      </button>
      <button class="icon-btn" id="theme-toggle" aria-label="切换深色 / 浅色主题" title="切换主题">
        <svg class="icon-sun" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19"/></svg>
        <svg class="icon-moon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
      </button>
      <button class="icon-btn menu-btn" id="menu-open" aria-label="打开菜单" aria-expanded="false">
        <span class="burger" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>
    </div>
  </div>
  <div class="reading-progress" id="reading-progress" aria-hidden="true"><span></span></div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <div class="mobile-menu-panel">
    <div class="mobile-menu-head">
      <span class="mobile-menu-title">目录</span>
      <button class="icon-btn" id="menu-close" aria-label="关闭菜单">✕</button>
    </div>
    <nav class="mobile-nav" aria-label="移动端导航">${mobileItems}
      <a class="m-nav-link" href="${u('about.html')}">关于本站</a>
    </nav>
    <div class="mobile-menu-foot">理解商业 · 掌握管理 · 创造长期价值</div>
  </div>
</div>
<div class="search-modal" id="search-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="全站搜索">
  <div class="search-panel">
    <div class="search-input-row">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
      <input type="search" id="search-input" placeholder="搜索文章、模型、书籍… 如「五力」「现金流」「定位」" autocomplete="off" aria-label="搜索关键词">
      <button class="search-close" id="search-close" aria-label="关闭搜索">ESC</button>
    </div>
    <div class="search-results" id="search-results" aria-live="polite"></div>
    <div class="search-foot"><span>↑↓ 选择 · Enter 打开</span><a href="${u('search.html')}" id="search-full-link">查看完整搜索结果 →</a></div>
  </div>
</div>`;
}