export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const urlFor = (base) => (p = '') => base + String(p).replace(/^\//, '');

export function fmtDate(d) {
  if (!d) return '';
  const [y, m, day] = d.split('-');
  return `${y} 年 ${Number(m)} 月 ${Number(day)} 日`;
}

export function sectionHead(en, title, desc = '', link = null) {
  return `<div class="section-head reveal">
    <div class="section-head-text">
      <span class="eyebrow">${esc(en)}</span>
      <h2 class="section-title">${esc(title)}</h2>
      ${desc ? `<p class="section-desc">${esc(desc)}</p>` : ''}
    </div>
    ${link ? `<a class="section-more" href="${link.href}">${esc(link.label)}<span aria-hidden="true">→</span></a>` : ''}
  </div>`;
}

export function breadcrumbs(u, items, siteUrl = '') {
  const links = items
    .map((it, i) =>
      i === items.length - 1
        ? `<span aria-current="page">${esc(it.label)}</span>`
        : `<a href="${u(it.path)}">${esc(it.label)}</a>`
    )
    .join('<span class="crumb-sep" aria-hidden="true">/</span>');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.path && siteUrl ? { item: siteUrl + it.path } : {})
    }))
  };
  return `<nav class="breadcrumbs" aria-label="面包屑导航">${links}</nav>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
}