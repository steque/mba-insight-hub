import '../styles/main.css';
import { initNav } from './nav.js';
import { initTheme } from './theme.js';
import { initReveal, initBackTop } from './ui.js';
import { initSearchModal, initSearchPage } from './search.js';
import { initArticle } from './article.js';
import { initTagFilter } from './filters.js';
import { initBooks } from './books.js';

const page = document.body.dataset.page;

initTheme();
initNav();
initReveal();
initBackTop();
initSearchModal();
initBooks();

if (page === 'article') initArticle();
if (page === 'category') initTagFilter();
if (page === 'search') initSearchPage();