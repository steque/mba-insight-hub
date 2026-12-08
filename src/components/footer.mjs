import { site, categories, knowledgeOrder } from '../data/site.js';
import { esc } from './shared.mjs';

export function footer(u) {
  const knowledgeLinks = knowledgeOrder
    .map((k) => `<a href="${u(categories[k].key + '.html')}">${esc(categories[k].name)}</a>`)
    .join('');
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <div class="footer-logo">${esc(site.name)}</div>
      <p class="footer-slogan">${esc(site.slogan)}</p>
      <p class="footer-desc">一个面向职场人士、管理者与创业者的开放式商业知识平台。所有内容均为原创教学性讲解，基于公开信息与经典管理理论整理。</p>
      <a class="footer-github" href="${site.repo}" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>
        GitHub 开源仓库
      </a>
    </div>
    <nav class="footer-col" aria-label="知识领域">
      <h3>知识领域</h3>
      ${knowledgeLinks}
    </nav>
    <nav class="footer-col" aria-label="学习入口">
      <h3>学习入口</h3>
      <a href="${u('mba.html')}">MBA 入门</a>
      <a href="${u('emba.html')}">EMBA 进阶</a>
      <a href="${u('roadmap.html')}">系统学习路线</a>
      <a href="${u('books.html')}">经典书籍资源</a>
      <a href="${u('cases.html')}">商业案例研究</a>
    </nav>
    <nav class="footer-col" aria-label="关于本站">
      <h3>关于</h3>
      <a href="${u('about.html')}">关于本站</a>
      <a href="${u('roadmap.html')}">学习指南</a>
      <a href="${u('about.html')}#disclaimer">内容免责声明</a>
      <a href="${u('sitemap.xml')}">网站地图</a>
    </nav>
  </div>
  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <span>© 2026 ${esc(site.name)} · 内容采用 CC BY-NC 4.0 许可，代码采用 MIT 许可</span>
      <span>本站为学习交流平台，不构成任何投资、报考或经营决策建议</span>
    </div>
  </div>
</footer>
<button class="back-top" id="back-top" aria-label="返回顶部" title="返回顶部">
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
</button>`;
}