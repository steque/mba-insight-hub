export function initArticle() {
  const progress = document.querySelector('#reading-progress span');
  const body = document.getElementById('article-body');
  const tocLinks = [...document.querySelectorAll('.toc a[data-toc]')];
  const headings = tocLinks
    .map((a) => document.getElementById(a.dataset.toc))
    .filter(Boolean);

  const onScroll = () => {
    if (progress && body) {
      const rect = body.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      progress.style.width = `${total > 0 ? (done / total) * 100 : 100}%`;
    }
    if (headings.length) {
      const line = window.scrollY + 120;
      let activeIdx = 0;
      headings.forEach((h, i) => {
        if (h.offsetTop <= line) activeIdx = i;
      });
      tocLinks.forEach((a, i) => a.classList.toggle('active', i === activeIdx));
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  document.getElementById('print-article')?.addEventListener('click', () => window.print());
}