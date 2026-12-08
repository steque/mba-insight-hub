const S = window.__SITE__;
let booksPromise = null;

function loadBooks() {
  if (!booksPromise) {
    const inline = document.getElementById('books-data');
    if (inline) {
      booksPromise = Promise.resolve(JSON.parse(inline.textContent));
    } else {
      booksPromise = fetch(S.base + 'books.json').then((r) => r.json());
    }
  }
  return booksPromise;
}

const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function coverHtml(b) {
  const shortAuthor = b.author.split('（')[0].split('，')[0];
  return `<div class="book-cover" style="--hue:${b.hue}" aria-hidden="true">
    <span class="bc-top">${escHtml(b.domainLabel || '')}</span>
    <span class="bc-title">${escHtml(b.title)}</span>
    <span class="bc-en">${escHtml(b.en)}</span>
    <span class="bc-rule"></span>
    <span class="bc-author">${escHtml(shortAuthor)}</span>
  </div>`;
}

function modalHtml(b) {
  return `<button class="bm-close" id="bm-close" aria-label="关闭导读">✕</button>
  <div class="bm-head">
    ${coverHtml(b)}
    <div>
      <h2>《${escHtml(b.title)}》</h2>
      <p class="bm-en">${escHtml(b.en)}${b.year ? ' · 首版 ' + b.year : ''}</p>
      <div class="bm-meta">
        <span>${escHtml(b.author)}</span><span>${escHtml(b.difficulty)}</span><span>${escHtml(b.domainLabel || '')}</span>
      </div>
    </div>
  </div>
  <div class="bm-section"><h3>核心思想</h3><p>${escHtml(b.core)}</p></div>
  <div class="bm-section"><h3>适合人群</h3><p>${escHtml(b.audience)}</p></div>
  <div class="bm-section"><h3>重点章节导读</h3><ul>${b.chapters.map((c) => `<li>${escHtml(c)}</li>`).join('')}</ul></div>
  <div class="bm-section"><h3>实际应用</h3><p>${escHtml(b.application)}</p></div>
  <div class="bm-section"><h3>延伸学习</h3><p>${escHtml(b.extend)}</p></div>
  <div class="bm-section"><p style="font-size:12.5px;color:var(--muted)">本站仅提供原创导读与读书笔记，不提供电子书下载。请通过正规渠道购买或借阅原著；不同中译本章节名可能略有差异。</p></div>`;
}

export function initBooks() {
  /* 书籍页筛选 */
  const grid = document.getElementById('book-list');
  if (grid) {
    const chips = document.querySelectorAll('[data-domain-filter]');
    const select = document.getElementById('difficulty-filter');
    const count = document.getElementById('books-count');
    const empty = document.getElementById('books-empty');
    let domain = 'all';
    const apply = () => {
      const diff = select.value;
      let shown = 0;
      grid.querySelectorAll('.book-card').forEach((card) => {
        const show = (domain === 'all' || card.dataset.domain === domain) && (diff === 'all' || card.dataset.difficulty === diff);
        card.classList.toggle('hidden-by-filter', !show);
        if (show) shown++;
      });
      count.textContent = `共 ${shown} 本`;
      empty.hidden = shown > 0;
    };
    chips.forEach((chip) =>
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        domain = chip.dataset.domainFilter;
        apply();
      })
    );
    select.addEventListener('change', apply);
  }

  /* 书籍导读弹窗（全站可用） */
  const modal = document.getElementById('book-modal');
  const panel = document.getElementById('book-modal-panel');
  if (!modal || !panel) return;

  const open = async (id) => {
    const books = await loadBooks();
    const b = books.find((x) => x.id === id);
    if (!b) return;
    const labels = { management: '管理学', strategy: '战略', marketing: '营销', finance: '财务', leadership: '领导力与组织', thinking: '思维与决策', innovation: '创新' };
    b.domainLabel = labels[b.domain] || b.domain;
    panel.innerHTML = modalHtml(b);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    panel.scrollTop = 0;
    document.getElementById('bm-close').addEventListener('click', close);
    document.getElementById('bm-close').focus();
  };
  const close = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.location.hash && document.getElementById('book-list')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book]');
    if (btn) {
      e.preventDefault();
      open(btn.dataset.book);
    }
  });

  if (window.location.hash && document.getElementById('book-list')) {
    const id = window.location.hash.slice(1);
    loadBooks().then((books) => {
      if (books.some((b) => b.id === id)) open(id);
    });
  }
}