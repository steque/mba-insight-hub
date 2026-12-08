import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSite } from './lib/pages.mjs';
import { books } from '../src/data/books.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function pagesPlugin() {
  let base = '/';
  let site = null;

  const getSite = (assets) => {
    // 内容每次构建重新读取，保证 dev 下修改 Markdown 即时生效
    site = buildSite({ base, assets, root });
    return site;
  };

  return {
    name: 'mih-pages',
    configResolved(config) {
      base = config.base.endsWith('/') ? config.base : config.base + '/';
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
          let rel = urlPath.startsWith(base) ? urlPath.slice(base.length) : urlPath.replace(/^\//, '');
          if (rel === '' || rel.endsWith('/')) rel += 'index.html';
          if (rel === 'search-index.json') {
            const s = getSite({ styles: [], scripts: [] });
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify(s.searchIndex));
            return;
          }
          if (!rel.endsWith('.html')) return next();
          const s = getSite({
            styles: [],
            scripts: ['src/scripts/main.js']
          });
          const page = s.pages.find((p) => p.path === rel);
          if (!page) return next();
          let html = page.html.replace(
            '<script type="module" src="' + base + 'src/scripts/main.js"></script>',
            '<script type="module" src="' + base + '@vite/client"></script>\n<script type="module" src="' + base + 'src/scripts/main.js"></script>'
          );
          html = await server.transformIndexHtml(urlPath, html);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (e) {
          next(e);
        }
      });
    },
    generateBundle(_options, bundle) {
      const entry = Object.values(bundle).find((b) => b.type === 'chunk' && b.isEntry);
      const styles = Object.values(bundle)
        .filter((b) => b.type === 'asset' && b.fileName.endsWith('.css'))
        .map((b) => b.fileName);
      if (!entry) throw new Error('未找到 JS 入口产物');
      const s = getSite({ styles, scripts: [entry.fileName] });
      for (const p of s.pages) {
        this.emitFile({ type: 'asset', fileName: p.path, source: p.html });
      }
      this.emitFile({ type: 'asset', fileName: 'search-index.json', source: JSON.stringify(s.searchIndex) });
      this.emitFile({ type: 'asset', fileName: 'books.json', source: JSON.stringify(books) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: s.sitemap });
      console.log(`[mih-pages] 生成 ${s.pages.length} 个页面，搜索索引 ${s.searchIndex.length} 条，文章 ${s.articles.length} 篇`);
    }
  };
}