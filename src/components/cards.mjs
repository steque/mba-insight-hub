import { categories } from '../data/site.js';
import { esc, fmtDate } from './shared.mjs';

export function articleCard(u, a, { showCover = true } = {}) {
  const cat = categories[a.category] || categories.management;
  const cover = showCover && a.cover
    ? `<a class="card-cover" href="${u(a.path)}" tabindex="-1" aria-hidden="true"><img src="${u(a.cover)}" alt="" loading="lazy"><span class="card-cat" style="--cat:${cat.color}">${esc(cat.name)}</span></a>`
    : '';
  return `<article class="article-card reveal" data-tags="${esc(a.tags.join(','))}">
  ${cover}
  <div class="card-body">
    ${!showCover || !a.cover ? `<span class="card-cat-inline" style="--cat:${cat.color}">${esc(cat.name)}</span>` : ''}
    <h3 class="card-title"><a href="${u(a.path)}">${esc(a.title)}</a></h3>
    <p class="card-desc">${esc(a.description)}</p>
    <div class="card-meta">
      <span>${fmtDate(a.updated)}</span>
      <span class="dot" aria-hidden="true">·</span>
      <span>约 ${a.readMinutes} 分钟</span>
    </div>
  </div>
</article>`;
}

export function caseCard(u, a) {
  const cover = a.cover
    ? `<a class="card-cover case-cover" href="${u(a.path)}" tabindex="-1" aria-hidden="true"><img src="${u(a.cover)}" alt="" loading="lazy"></a>`
    : '';
  return `<article class="article-card case-card reveal" data-tags="${esc(a.tags.join(','))}">
  ${cover}
  <div class="card-body">
    <span class="card-cat-inline" style="--cat:#10243A">案例研究</span>
    <h3 class="card-title"><a href="${u(a.path)}">${esc(a.title)}</a></h3>
    <p class="card-desc">${esc(a.description)}</p>
    <div class="card-meta"><span>约 ${a.readMinutes} 分钟</span><span class="dot">·</span><span>${esc(a.tags[0] || '')}</span></div>
  </div>
</article>`;
}

export function tagChips(tags, { active = '全部' } = {}) {
  const all = ['全部', ...tags];
  return `<div class="filter-chips" role="group" aria-label="按标签筛选">
  ${all.map((t) => `<button class="chip${t === active ? ' active' : ''}" data-filter="${esc(t)}">${esc(t)}</button>`).join('')}
</div>`;
}