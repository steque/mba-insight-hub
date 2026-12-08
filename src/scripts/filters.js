export function initTagFilter() {
  const list = document.getElementById('article-list');
  if (!list) return;
  const chips = document.querySelectorAll('.filter-chips .chip[data-filter]');
  let empty = list.parentElement.querySelector('.empty-state[data-filter-empty]');
  if (!empty) {
    empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.dataset.filterEmpty = '1';
    empty.hidden = true;
    empty.textContent = list.dataset.empty || '该标签下暂无内容。';
    list.after(empty);
  }
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const tag = chip.dataset.filter;
      let shown = 0;
      list.querySelectorAll('.article-card').forEach((card) => {
        const tags = (card.dataset.tags || '').split(',');
        const show = tag === '全部' || tags.includes(tag);
        card.classList.toggle('hidden-by-filter', !show);
        if (show) shown++;
      });
      empty.hidden = shown > 0;
    });
  });
}