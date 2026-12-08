const S = window.__SITE__;
let indexPromise = null;

function loadIndex() {
  if (!indexPromise) {
    indexPromise = fetch(S.searchIndex).then((r) => {
      if (!r.ok) throw new Error('搜索索引加载失败');
      return r.json();
    });
  }
  return indexPromise;
}

const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function highlight(text, terms) {
  let out = escHtml(text);
  for (const t of terms) {
    if (!t) continue;
    const re = new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    out = out.replace(re, '<mark>$1</mark>');
  }
  return out;
}

export function searchEntries(entries, query, limit = 30) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const scored = [];
  for (const e of entries) {
    const title = e.t.toLowerCase();
    const tags = (e.g || []).join(' ').toLowerCase();
    const desc = (e.d || '').toLowerCase();
    const body = (e.x || '').toLowerCase();
    let score = 0;
    let matchedAll = true;
    for (const t of terms) {
      let s = 0;
      if (title.includes(t)) s += 12;
      if (tags.includes(t)) s += 7;
      if (desc.includes(t)) s += 4;
      if (body.includes(t)) s += 2;
      if (s === 0) matchedAll = false;
      score += s;
    }
    if (score > 0 && (matchedAll || terms.length === 1)) scored.push({ e, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.e);
}

function snippet(e, terms) {
  const body = e.x || e.d || '';
  const lower = body.toLowerCase();
  let pos = -1;
  for (const t of terms) {
    pos = lower.indexOf(t);
    if (pos >= 0) break;
  }
  if (pos < 0) return e.d || body.slice(0, 120);
  const start = Math.max(0, pos - 40);
  return (start > 0 ? '…' : '') + body.slice(start, start + 150) + '…';
}

function resultHtml(e, terms) {
  const href = S.base + e.u;
  return `<a class="search-result" href="${href}">
    <span class="sr-kind">${escHtml(e.k)}</span><span class="sr-cat">${escHtml(e.c)}</span>
    <h3>${highlight(e.t, terms)}</h3>
    <p>${highlight(snippet(e, terms), terms)}</p>
  </a>`;
}

/* ---------- 全站搜索弹窗 ---------- */
export function initSearchModal() {
  const modal = document.getElementById('search-modal');
  const openBtn = document.getElementById('search-open');
  const closeBtn = document.getElementById('search-close');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const fullLink = document.getElementById('search-full-link');
  if (!modal || !input) return;
  let selected = -1;
  let current = [];

  const setOpen = (open) => {
    modal.classList.toggle('open', open);
    modal.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      input.value = '';
      results.innerHTML = '<div class="search-empty">输入关键词开始搜索，支持标题、正文与标签。<br>试试「五力」「现金流」「激励」「画布」</div>';
      setTimeout(() => input.focus(), 30);
    }
  };
  openBtn?.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  modal.addEventListener('click', (e) => { if (e.target === modal) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      setOpen(true);
    }
    if (e.key === 'Escape' && modal.classList.contains('open')) setOpen(false);
  });

  const render = async () => {
    const q = input.value.trim();
    fullLink.href = S.base + 'search.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    if (!q) {
      results.innerHTML = '<div class="search-empty">输入关键词开始搜索，支持标题、正文与标签。</div>';
      current = [];
      return;
    }
    const entries = await loadIndex();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    current = searchEntries(entries, q, 12);
    selected = -1;
    results.innerHTML = current.length
      ? current.map((e) => resultHtml(e, terms)).join('')
      : `<div class="search-empty">没有找到与「${escHtml(q)}」相关的内容。<br>试试更短的关键词，如「战略」「报表」「定位」。</div>`;
  };
  let timer;
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  input.addEventListener('keydown', (e) => {
    const items = [...results.querySelectorAll('.search-result')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!items.length) return;
      selected = e.key === 'ArrowDown' ? Math.min(selected + 1, items.length - 1) : Math.max(selected - 1, 0);
      items.forEach((el, i) => el.classList.toggle('selected', i === selected));
      items[selected].scrollIntoView({ block: 'nearest' });
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (selected >= 0 && items[selected]) items[selected].click();
      else if (input.value.trim()) window.location.href = S.base + 'search.html?q=' + encodeURIComponent(input.value.trim());
    }
  });
}

/* ---------- 搜索结果页 ---------- */
export function initSearchPage() {
  const input = document.getElementById('search-page-input');
  const results = document.getElementById('search-page-results');
  const count = document.getElementById('search-page-count');
  if (!input) return;

  const run = async (q) => {
    if (!q.trim()) {
      count.textContent = '输入关键词，或点击下方热门词开始。';
      results.innerHTML = '';
      return;
    }
    const entries = await loadIndex();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    const found = searchEntries(entries, q, 50);
    count.textContent = `「${q}」共找到 ${found.length} 条结果`;
    results.innerHTML = found.length
      ? found.map((e) => resultHtml(e, terms)).join('')
      : `<div class="empty-state">没有找到相关内容。试试更短的关键词，或浏览<a href="${S.base}roadmap.html">学习路线</a>。</div>`;
  };

  const params = new URLSearchParams(window.location.search);
  const initial = params.get('q') || '';
  input.value = initial;
  if (initial) run(initial);
  else count.textContent = '输入关键词，或点击下方热门词开始。';

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const q = input.value.trim();
      const url = new URL(window.location.href);
      if (q) url.searchParams.set('q', q); else url.searchParams.delete('q');
      window.history.replaceState(null, '', url);
      run(q);
    }, 180);
  });
  document.querySelectorAll('[data-hot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value = btn.dataset.hot;
      const url = new URL(window.location.href);
      url.searchParams.set('q', btn.dataset.hot);
      window.history.replaceState(null, '', url);
      run(btn.dataset.hot);
      input.focus();
    });
  });
}