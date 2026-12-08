import { Marked } from 'marked';
import fs from 'node:fs';
import path from 'node:path';

export function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { meta: {}, body: raw };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    meta[key] = val;
  }
  if (typeof meta.tags === 'string') {
    meta.tags = meta.tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean);
  }
  meta.featured = meta.featured === 'true';
  return { meta, body: raw.slice(m[0].length) };
}

function headingId(text, i) {
  const clean = text.replace(/<[^>]+>/g, '').trim().replace(/\s+/g, '-').replace(/[^\w\u4e00-\u9fff-]/g, '');
  return clean ? `sec-${i}-${clean.slice(0, 24)}` : `sec-${i}`;
}

export function renderMarkdown(body, base) {
  const toc = [];
  let hIndex = 0;
  // marked v12 的自定义 renderer 仍使用经典签名：heading(text, level, raw)
  const renderer = {
    heading(text, level, raw) {
      if (level === 2 || level === 3) {
        const id = headingId(raw || text, hIndex++);
        toc.push({ id, depth: level, text: String(raw || text).replace(/[*`]/g, '') });
        return `<h${level} id="${id}"><a class="h-anchor" href="#${id}" aria-hidden="true">#</a>${text}</h${level}>\n`;
      }
      return `<h${level}>${text}</h${level}>\n`;
    },
    image(href, title, alt) {
      let src = href || '';
      if (src.startsWith('/')) src = base + src.slice(1);
      const altText = alt || '';
      const isDiagram = src.includes('/diagrams/');
      const img = `<img src="${src}" alt="${altText}" loading="lazy"${isDiagram ? ' class="diagram-img"' : ''}>`;
      if (isDiagram) {
        return `<figure class="diagram-figure">${img}<figcaption>图解 · ${altText}</figcaption></figure>`;
      }
      return `<figure class="content-figure">${img}${altText ? `<figcaption>${altText}</figcaption>` : ''}</figure>`;
    },
    table(header, body) {
      return `<div class="table-wrap"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>\n`;
    },
    link(href, title, text) {
      let url = href || '';
      if (url.startsWith('/')) url = base + url.slice(1);
      const titleAttr = title ? ` title="${title}"` : '';
      const external = /^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${url}"${titleAttr}${external}>${text}</a>`;
    }
  };
  const parser = new Marked({ gfm: true, breaks: false });
  parser.use({ renderer });
  const html = parser.parse(body);
  const plainText = body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const cjkCount = (plainText.match(/[\u4e00-\u9fff]/g) || []).length;
  const readMinutes = Math.max(3, Math.round(cjkCount / 420));
  return { html, toc, plainText, readMinutes, cjkCount };
}

export function loadContent(rootDir) {
  const contentDir = path.join(rootDir, 'src', 'content');
  const articles = [];
  if (!fs.existsSync(contentDir)) return articles;
  for (const dir of fs.readdirSync(contentDir)) {
    const full = path.join(contentDir, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const file of fs.readdirSync(full)) {
      if (!file.endsWith('.md')) continue;
      const raw = fs.readFileSync(path.join(full, file), 'utf8');
      const { meta, body } = parseFrontmatter(raw);
      const slug = file.replace(/\.md$/, '');
      if (!meta.title) throw new Error(`文章缺少 title frontmatter: ${dir}/${file}`);
      if (!meta.description) throw new Error(`文章缺少 description frontmatter: ${dir}/${file}`);
      const category = meta.category || dir;
      articles.push({
        slug,
        path: `articles/${slug}.html`,
        dir,
        category,
        title: meta.title,
        description: meta.description,
        tags: meta.tags || [],
        date: meta.date || '2026-11-01',
        updated: meta.updated || meta.date || '2026-12-01',
        cover: meta.cover || '',
        diagram: meta.diagram || '',
        featured: !!meta.featured,
        order: meta.order ? Number(meta.order) : 99,
        body
      });
    }
  }
  articles.sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
  return articles;
}