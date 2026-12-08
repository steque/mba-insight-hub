import path from 'node:path';
import { site, categories, nav, models, templates, knowledgeOrder } from '../../src/data/site.js';
import { books, bookDomains } from '../../src/data/books.js';
import { roadmaps } from '../../src/data/roadmaps.js';
import { loadContent, renderMarkdown } from './markdown.mjs';
import { baseLayout } from '../../src/layouts/base.mjs';
import { esc, urlFor, fmtDate, sectionHead, breadcrumbs } from '../../src/components/shared.mjs';
import { articleCard, caseCard, tagChips } from '../../src/components/cards.mjs';

const domainLabel = (key) => (bookDomains.find((d) => d.key === key) || {}).label || key;

const categoryBookMap = {
  mba: ['management'],
  emba: ['leadership', 'strategy'],
  management: ['management', 'leadership'],
  strategy: ['strategy'],
  finance: ['finance'],
  marketing: ['marketing'],
  hr: ['leadership', 'thinking'],
  leadership: ['leadership', 'management'],
  operations: ['innovation', 'leadership'],
  entrepreneurship: ['innovation', 'strategy'],
  cases: ['strategy', 'innovation', 'leadership']
};

function bookCover(b) {
  const shortAuthor = b.author.split('（')[0].split('，')[0];
  return `<div class="book-cover" style="--hue:${b.hue}" aria-hidden="true">
    <span class="bc-top">${esc(domainLabel(b.domain))}</span>
    <span class="bc-title">${esc(b.title)}</span>
    <span class="bc-en">${esc(b.en)}</span>
    <span class="bc-rule"></span>
    <span class="bc-author">${esc(shortAuthor)}</span>
  </div>`;
}

function bookCard(u, b) {
  return `<article class="book-card reveal" data-domain="${b.domain}" data-difficulty="${b.difficulty}">
  <button class="book-cover-btn" data-book="${b.id}" aria-label="查看《${esc(b.title)}》导读">
    ${bookCover(b)}
  </button>
  <div class="book-info">
    <div class="book-meta-row"><span class="book-domain">${esc(domainLabel(b.domain))}</span><span class="book-diff diff-${b.difficulty}">${esc(b.difficulty)}</span></div>
    <h3 class="book-title"><button data-book="${b.id}">${esc(b.title)}</button></h3>
    <p class="book-author">${esc(b.author)}</p>
    <p class="book-core">${esc(b.core.slice(0, 72))}…</p>
    <button class="book-more" data-book="${b.id}">阅读导读 →</button>
  </div>
</article>`;
}

function pageHero(u, { eyebrow, title, desc, crumbs, color = '#10243A', icon = '' }) {
  return `<section class="page-hero" style="--hero-accent:${color}">
  <div class="container">
    ${breadcrumbs(u, crumbs, site.url)}
    <div class="page-hero-inner">
      ${icon ? `<div class="page-hero-icon">${icon}</div>` : ''}
      <div>
        <span class="eyebrow light">${esc(eyebrow)}</span>
        <h1>${esc(title)}</h1>
        <p class="page-hero-desc">${esc(desc)}</p>
      </div>
    </div>
  </div>
</section>`;
}

export function buildSite({ base, assets, root }) {
  const u = urlFor(base);
  const articles = loadContent(root);
  const bySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
  const rendered = {};
  for (const a of articles) {
    rendered[a.slug] = renderMarkdown(a.body, base);
    Object.assign(a, {
      readMinutes: rendered[a.slug].readMinutes,
      html: rendered[a.slug].html,
      toc: rendered[a.slug].toc,
      plainText: rendered[a.slug].plainText
    });
  }
  const tutorials = articles.filter((a) => a.category !== 'cases');
  const cases = articles.filter((a) => a.category === 'cases');
  const pages = [];
  const add = (p, html) => pages.push({ path: p, html });

  /* ---------------- 首页 ---------------- */
  const byFreshness = (a, b) => String(b.updated || b.date).localeCompare(String(a.updated || a.date));
  const featuredFlagged = tutorials.filter((a) => a.featured).sort(byFreshness);
  const featured = [
    ...featuredFlagged,
    ...tutorials.filter((a) => !a.featured).sort(byFreshness)
  ].slice(0, 3);
  const heroPick = featured[1] || featured[0] || null;
  const homeStats = [
    [tutorials.length, '篇原创教程'],
    [books.length, '本经典导读'],
    [16, '张模型图解'],
    [cases.length, '篇企业案例']
  ];
  const domainCards = knowledgeOrder
    .map((k) => {
      const c = categories[k];
      const count = tutorials.filter((a) => a.category === k).length;
      return `<a class="domain-card reveal" href="${u(k + '.html')}" style="--cat:${c.color}">
      <span class="domain-icon">${c.icon}</span>
      <span class="domain-name">${esc(c.name)}</span>
      <span class="domain-en">${esc(c.en)}</span>
      <span class="domain-count">${count} 篇教程 →</span>
    </a>`;
    })
    .join('');
  const pathSteps = roadmaps[0].stages
    .map(
      (s, i) => `<div class="path-step reveal">
      <span class="path-num">${String(i + 1).padStart(2, '0')}</span>
      <span class="path-period">${esc(s.period)}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.focus)}</p>
    </div>`
    )
    .join('');
  const embaTopics = [
    ['企业战略', 'what-is-strategy', '战略取舍与执行的完整逻辑'],
    ['公司治理', 'corporate-governance', '董事会、股东与管理层制衡'],
    ['资本运作', 'npv-irr-valuation', '投资决策与估值的基本语言'],
    ['并购重组', 'ma-integration', '为什么多数并购毁掉价值'],
    ['组织变革', 'organizational-culture', '文化重塑与变革阻力管理'],
    ['企业家领导力', 'why-executives-emba', '从管理者到决策者的修炼']
  ]
    .map(
      ([name, slug, desc]) => `<a class="emba-tile reveal" href="${u(bySlug[slug] ? bySlug[slug].path : 'emba.html')}">
      <h3>${esc(name)}</h3><p>${esc(desc)}</p><span class="emba-arrow" aria-hidden="true">→</span>
    </a>`
    )
    .join('');
  const modelTiles = models
    .map(
      (m) => `<a class="model-tile reveal" href="${u('articles/' + m.article)}">
      <span class="model-thumb"><img src="${u('assets/diagrams/' + m.diagram)}" alt="${esc(m.name)}图解" loading="lazy"></span>
      <span class="model-name">${esc(m.name)}</span>
      <span class="model-desc">${esc(m.desc)}</span>
    </a>`
    )
    .join('');
  const homeBooks = books.slice(0, 4).map((b) => `<div class="home-book reveal">${bookCover(b)}<div><h3>${esc(b.title)}</h3><p class="hb-author">${esc(b.author.split('（')[0])}</p><p class="hb-core">${esc(b.core.slice(0, 56))}…</p><button class="book-more" data-book="${b.id}">查看导读 →</button></div></div>`).join('');
  const templateCards = templates
    .map(
      (t) => `<a class="template-card reveal" href="${u('assets/templates/' + t.file)}" download>
      <span class="template-icon" aria-hidden="true">${t.icon}</span>
      <span class="template-name">${esc(t.name)}</span>
      <span class="template-desc">${esc(t.desc)}</span>
      <span class="template-dl">下载模板 ↓</span>
    </a>`
    )
    .join('');

  const homeContent = `
<section class="hero">
  <div class="hero-bg" aria-hidden="true"><img src="${u('assets/images/hero-business-school.webp')}" alt=""></div>
  <div class="hero-grid-overlay" aria-hidden="true"></div>
  <div class="container hero-inner">
    <div class="hero-copy">
      <span class="hero-eyebrow reveal">MBA · EMBA · 商业管理知识平台</span>
      <h1 class="reveal">理解商业，掌握管理，<br><em>创造长期价值。</em></h1>
      <p class="hero-sub reveal">${esc(site.description)}</p>
      <div class="hero-actions reveal">
        <a class="btn btn-gold" href="${u('mba.html')}">开始 MBA 学习<span aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="${u('emba.html')}">探索 EMBA 知识</a>
      </div>
      <div class="hero-stats reveal">
        ${homeStats.map(([n, l]) => `<div class="hero-stat"><strong>${n}</strong><span>${l}</span></div>`).join('')}
      </div>
    </div>
    <aside class="hero-featured reveal" aria-label="精选教程">
      <span class="hf-label">本期研习</span>
      <a href="${u(heroPick ? heroPick.path : 'strategy.html')}">
        <img src="${u(heroPick && heroPick.cover ? heroPick.cover : 'assets/images/strategy-meeting.webp')}" alt="${esc(heroPick ? heroPick.title : '商业战略讨论场景')}">
        <span class="hf-cat">${esc(heroPick ? categories[heroPick.category].name : '战略管理')}</span>
        <h2>${esc(heroPick ? heroPick.title : '波特五力模型')}</h2>
        <span class="hf-meta">约 ${heroPick ? heroPick.readMinutes : 12} 分钟 · 含分析表格与练习</span>
      </a>
    </aside>
  </div>
  <a class="hero-scroll" href="#domains" aria-label="向下浏览"><span></span></a>
</section>

<section class="section" id="domains">
  <div class="container">
    ${sectionHead('Knowledge Domains', '核心知识领域', '八大领域覆盖商学院核心课程，每个领域都有系统教程、模型图解与实操工具。')}
    <div class="domain-grid">${domainCards}</div>
  </div>
</section>

<section class="section section-tint">
  <div class="container">
    ${sectionHead('MBA Learning Path', 'MBA 学习路径', '从零基础到系统掌握：四个阶段、十二个月，每阶段都有明确产出。', { href: u('roadmap.html'), label: '查看完整路线' })}
    <div class="path-grid">${pathSteps}</div>
  </div>
</section>

<section class="section section-navy">
  <div class="container">
    ${sectionHead('Executive Track', 'EMBA 高阶专题', '面向决策者的六大命题：不再纠缠工具细节，直指企业级取舍。', { href: u('emba.html'), label: '进入 EMBA 进阶' })}
    <div class="emba-grid">${embaTopics}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    ${sectionHead('Featured Articles', '精选深度文章', '每篇都包含完整案例、分析表格与动手练习，而非概念罗列。', { href: u('management.html'), label: '浏览全部教程' })}
    <div class="card-grid cols-3">${featured.map((a) => articleCard(u, a)).join('')}</div>
  </div>
</section>

<section class="section section-tint">
  <div class="container">
    ${sectionHead('Classic Library', '经典商业书籍', '十六本商业经典的原创导读：核心思想、重点章节与应用场景。', { href: u('books.html'), label: '进入书籍资源库' })}
    <div class="home-books">${homeBooks}</div>
  </div>
</section>

<section class="section" id="models">
  <div class="container">
    ${sectionHead('Model Gallery', '商业模型图解', '本地手绘 SVG 图解，点击任一模型进入配套深度教程。')}
    <div class="model-grid">${modelTiles}</div>
  </div>
</section>

<section class="section section-tint">
  <div class="container">
    ${sectionHead('Case Studies', '商业案例研究', '基于公开信息的教学案例：在真实企业的成败中检验管理理论。', { href: u('cases.html'), label: '全部案例' })}
    <div class="card-grid cols-3">${cases.slice(0, 3).map((a) => caseCard(u, a)).join('')}</div>
  </div>
</section>

<section class="section" id="templates">
  <div class="container">
    ${sectionHead('Toolkit', '学习资源与工具模板', '可直接下载使用的管理工具：分析工作表、预算表、会议纪要与计划书大纲。')}
    <div class="template-grid">${templateCards}</div>
  </div>
</section>

<section class="cta-band">
  <div class="container cta-inner reveal">
    <div>
      <h2>把碎片知识，变成系统能力。</h2>
      <p>三条系统学习路线，为不同阶段的你设计：零基础自学、新任管理者、企业决策者。</p>
    </div>
    <a class="btn btn-gold" href="${u('roadmap.html')}">选择我的学习路线<span aria-hidden="true">→</span></a>
  </div>
</section>`;

  add(
    'index.html',
    baseLayout(u, {
      title: site.name,
      description: site.description,
      path: 'index.html',
      page: 'home',
      content: homeContent,
      assets,
      base,
      activeNav: 'index.html',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.name,
        url: site.url,
        inLanguage: 'zh-CN',
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: site.url + 'search.html?q={search_term_string}' },
          'query-input': 'required name=search_term_string'
        }
      }
    })
  );

  /* ---------------- 分类主页 ---------------- */
  for (const key of [...knowledgeOrder, 'mba', 'emba', 'cases']) {
    const c = categories[key];
    const list = articles.filter((a) => a.category === key).sort((a, b) => a.order - b.order || a.date.localeCompare(b.date));
    const allTags = [...new Set(list.flatMap((a) => a.tags))];
    const catModels = models.filter((m) => bySlug[m.article.replace('.html', '')]?.category === key).slice(0, 3);
    const recBooks = books.filter((b) => (categoryBookMap[key] || []).includes(b.domain)).slice(0, 3);
    const isCases = key === 'cases';
    const content = `
${pageHero(u, {
  eyebrow: c.en,
  title: c.name,
  desc: c.tagline,
  crumbs: [{ label: '首页', path: 'index.html' }, { label: c.name }],
  color: c.color,
  icon: c.icon
})}
<section class="section">
  <div class="container">
    <div class="cat-intro reveal">
      <p>${esc(c.intro)}</p>
      <div class="cat-topics">${c.topics.map((t) => `<span class="topic-pill">${esc(t)}</span>`).join('')}</div>
    </div>
    ${
      catModels.length
        ? `<div class="cat-models reveal">${catModels
            .map(
              (m) => `<a class="cat-model" href="${u('articles/' + m.article)}"><img src="${u('assets/diagrams/' + m.diagram)}" alt="${esc(m.name)}" loading="lazy"><span>${esc(m.name)}</span></a>`
            )
            .join('')}</div>`
        : ''
    }
    <div class="list-toolbar">
      <h2 class="list-title">${isCases ? '全部案例' : '全部教程'}<span class="list-count">${list.length} 篇</span></h2>
      ${tagChips(allTags)}
    </div>
    <div class="card-grid cols-3" id="article-list" data-empty="该标签下暂无内容，试试其他标签。">
      ${list.map((a) => (isCases ? caseCard(u, a) : articleCard(u, a))).join('')}
    </div>
    ${
      recBooks.length
        ? `<div class="cat-books reveal">
      <h2 class="list-title">配套阅读</h2>
      <div class="home-books">${recBooks
        .map((b) => `<div class="home-book">${bookCover(b)}<div><h3>${esc(b.title)}</h3><p class="hb-author">${esc(b.author.split('（')[0])}</p><p class="hb-core">${esc(b.core.slice(0, 56))}…</p><button class="book-more" data-book="${b.id}">查看导读 →</button></div></div>`)
        .join('')}</div>
    </div>`
        : ''
    }
  </div>
</section>`;
    add(
      key + '.html',
      baseLayout(u, {
        title: c.name,
        description: c.intro.slice(0, 120),
        path: key + '.html',
        page: 'category',
        content,
        assets,
        base,
        activeNav: key + '.html'
      })
    );
  }

  /* ---------------- 文章详情页 ---------------- */
  for (const a of articles) {
    const c = categories[a.category] || categories.management;
    const r = rendered[a.slug];
    const siblings = articles.filter((x) => x.category === a.category).sort((x, y) => x.order - y.order || x.date.localeCompare(y.date));
    const idx = siblings.findIndex((x) => x.slug === a.slug);
    const prev = siblings[idx - 1];
    const next = siblings[idx + 1];
    const related = articles
      .filter((x) => x.slug !== a.slug)
      .map((x) => ({ x, score: (x.category === a.category ? 2 : 0) + x.tags.filter((t) => a.tags.includes(t)).length }))
      .filter((s) => s.score > 0)
      .sort((p, q) => q.score - p.score)
      .slice(0, 3)
      .map((s) => s.x);
    const tocHtml = r.toc.length
      ? `<nav class="toc" aria-label="文章目录"><h2>本文目录</h2><ol>${r.toc
          .map((t) => `<li class="toc-${t.depth}"><a href="#${t.id}" data-toc="${t.id}">${esc(t.text)}</a></li>`)
          .join('')}</ol></nav>`
      : '';
    const recBooks = books.filter((b) => (categoryBookMap[a.category] || []).includes(b.domain)).slice(0, 2);
    const coverHtml = a.cover
      ? `<figure class="article-cover reveal"><img src="${u(a.cover)}" alt="${esc(a.title)}配图"><figcaption>${esc(c.name)} · 教学配图</figcaption></figure>`
      : '';
    const content = `
<div class="article-head" style="--cat:${c.color}">
  <div class="container">
    ${breadcrumbs(u, [{ label: '首页', path: 'index.html' }, { label: c.name, path: a.category + '.html' }, { label: a.title }], site.url)}
    <span class="article-cat">${esc(c.name)}</span>
    <h1>${esc(a.title)}</h1>
    <p class="article-lead">${esc(a.description)}</p>
    <div class="article-meta">
      <span>发布 ${fmtDate(a.date)}</span><span class="dot">·</span>
      <span>更新 ${fmtDate(a.updated)}</span><span class="dot">·</span>
      <span>约 ${a.readMinutes} 分钟读完</span><span class="dot">·</span>
      <span>${r.cjkCount} 字</span>
    </div>
    <div class="article-tags">${a.tags.map((t) => `<a class="tag" href="${u('search.html?q=' + encodeURIComponent(t))}">#${esc(t)}</a>`).join('')}</div>
  </div>
</div>
<div class="container article-layout">
  <article class="article-body prose" id="article-body">
    ${coverHtml}
    ${r.html}
    <div class="article-end">
      <div class="article-actions">
        <button class="btn btn-line" id="print-article">打印 / 保存本文</button>
        <a class="btn btn-line" href="${u(a.category + '.html')}">返回${esc(c.name)}</a>
      </div>
      <nav class="pager" aria-label="上一篇下一篇">
        ${prev ? `<a class="pager-link prev" href="${u(prev.path)}"><span>← 上一篇</span><strong>${esc(prev.title)}</strong></a>` : '<span class="pager-link empty"></span>'}
        ${next ? `<a class="pager-link next" href="${u(next.path)}"><span>下一篇 →</span><strong>${esc(next.title)}</strong></a>` : '<span class="pager-link empty"></span>'}
      </nav>
    </div>
  </article>
  <aside class="article-aside">
    ${tocHtml}
    ${
      recBooks.length
        ? `<div class="aside-books"><h2>配套书籍</h2>${recBooks
            .map((b) => `<button class="aside-book" data-book="${b.id}"><strong>${esc(b.title)}</strong><span>${esc(b.author.split('（')[0])}</span></button>`)
            .join('')}</div>`
        : ''
    }
    <div class="aside-note">本站内容均为原创教学讲解，案例数字如标注"教学模拟数据"则不构成任何真实企业数据。</div>
  </aside>
</div>
${
  related.length
    ? `<section class="section section-tint related-section"><div class="container">
  ${sectionHead('Related Reading', '相关文章推荐')}
  <div class="card-grid cols-3">${related.map((x) => articleCard(u, x, { showCover: false })).join('')}</div>
</div></section>`
    : ''
}`;
    add(
      a.path,
      baseLayout(u, {
        title: a.title,
        description: a.description,
        path: a.path,
        page: 'article',
        bodyClass: 'has-progress',
        content,
        assets,
        base,
        ogType: 'article',
        ogImage: a.cover ? a.cover.replace(/^\//, '') : 'assets/images/og-cover.jpg',
        activeNav: a.category + '.html',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: a.title,
          description: a.description,
          inLanguage: 'zh-CN',
          datePublished: a.date,
          dateModified: a.updated,
          author: { '@type': 'Organization', name: site.author },
          publisher: { '@type': 'Organization', name: site.name },
          image: a.cover ? site.url + a.cover.replace(/^\//, '') : site.url + 'assets/images/og-cover.jpg',
          mainEntityOfPage: site.url + a.path,
          keywords: a.tags.join(',')
        }
      })
    );
  }

  /* ---------------- 书籍资源 ---------------- */
  const booksContent = `
${pageHero(u, {
  eyebrow: 'Classic Business Library',
  title: '经典书籍资源库',
  desc: '十六本商业经典的原创导读：核心思想、重点章节、实际应用与延伸学习。本站不提供任何电子书下载。',
  crumbs: [{ label: '首页', path: 'index.html' }, { label: '书籍资源' }],
  color: '#8C6D3F'
})}
<section class="section">
  <div class="container">
    <div class="list-toolbar books-toolbar">
      <div class="filter-chips" role="group" aria-label="按领域筛选">
        ${bookDomains.map((d, i) => `<button class="chip${i === 0 ? ' active' : ''}" data-domain-filter="${d.key}">${esc(d.label)}</button>`).join('')}
      </div>
      <label class="diff-select">阅读难度
        <select id="difficulty-filter" aria-label="按阅读难度筛选">
          <option value="all">全部</option><option value="入门">入门</option><option value="进阶">进阶</option><option value="高阶">高阶</option>
        </select>
      </label>
    </div>
    <p class="books-count" id="books-count" aria-live="polite">共 ${books.length} 本</p>
    <div class="book-grid" id="book-list">
      ${books.map((b) => bookCard(u, b)).join('')}
    </div>
    <div class="empty-state" id="books-empty" hidden>没有符合条件的书籍，试试放宽筛选。</div>
    <div class="library-note reveal">
      <h2>如何使用这个书单</h2>
      <p>按「入门 → 进阶 → 高阶」的顺序在每个领域选一本精读即可，贪多嚼不烂。每本书的导读都给出重点章节与应用练习，读完后回到本站对应教程做实操，形成"读书—框架—练习"的闭环。书籍信息基于公开出版资料整理；不同中译本章节名可能略有差异。</p>
    </div>
  </div>
</section>
<script type="application/json" id="books-data">${JSON.stringify(books).replace(/</g, '\\u003c')}</script>
<div class="book-modal" id="book-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="书籍导读">
  <div class="book-modal-panel" id="book-modal-panel"></div>
</div>`;
  add(
    'books.html',
    baseLayout(u, {
      title: '经典书籍资源库',
      description: '16 本商业经典书籍的原创导读：德鲁克、波特、柯林斯、克里斯坦森、科特勒、卡尼曼等核心思想、重点章节与实际应用。',
      path: 'books.html',
      page: 'books',
      content: booksContent,
      assets,
      base,
      activeNav: 'books.html'
    })
  );

  /* ---------------- 学习路线 ---------------- */
  const routeSections = roadmaps
    .map((r) => {
      const stages = r.stages
        .map((s, i) => {
          const arts = s.articles
            .map((slug) => bySlug[slug])
            .filter(Boolean)
            .map((a) => `<a href="${u(a.path)}">${esc(a.title)}</a>`)
            .join('');
          const bks = s.books
            .map((id) => books.find((b) => b.id === id))
            .filter(Boolean)
            .map((b) => `<button data-book="${b.id}">《${esc(b.title)}》</button>`)
            .join('');
          return `<div class="stage reveal">
        <div class="stage-marker"><span>${i + 1}</span></div>
        <div class="stage-body">
          <span class="stage-period">${esc(s.period)}</span>
          <h3>${esc(s.title)}</h3>
          <p class="stage-focus">${esc(s.focus)}</p>
          <div class="stage-links"><span class="stage-label">教程</span>${arts}</div>
          <div class="stage-links"><span class="stage-label">书籍</span>${bks}</div>
          <div class="stage-practice"><strong>阶段产出：</strong>${esc(s.practice)}</div>
        </div>
      </div>`;
        })
        .join('');
      return `<section class="route-section" id="${r.id}" style="--route:${r.color}">
      <div class="container">
        <div class="route-head reveal">
          <span class="eyebrow">${esc(r.en)}</span>
          <h2>${esc(r.name)}</h2>
          <div class="route-meta"><span>${esc(r.duration)}</span><span class="dot">·</span><span>${esc(r.audience)}</span></div>
          <p class="route-goal">${esc(r.goal)}</p>
        </div>
        <div class="stages">${stages}</div>
      </div>
    </section>`;
    })
    .join('');
  const roadmapContent = `
${pageHero(u, {
  eyebrow: 'Learning Roadmaps',
  title: '系统学习路线',
  desc: '三条为不同阶段设计的路线：零基础 MBA 自学、新任管理者进阶、EMBA 高管决策。每阶段都有教程、书籍与明确的阶段产出。',
  crumbs: [{ label: '首页', path: 'index.html' }, { label: '学习路线' }],
  color: '#C6A56B'
})}
<section class="section">
  <div class="container">
    <figure class="diagram-figure wide reveal">
      <img src="${u('assets/diagrams/mba-learning-path.svg')}" alt="MBA 学习路线图：四阶段十二个月">
      <figcaption>图解 · MBA 自学路线总览（12 个月 · 四阶段）</figcaption>
    </figure>
    <div class="route-jump reveal">
      ${roadmaps.map((r) => `<a class="chip" href="#${r.id}">${esc(r.name)}</a>`).join('')}
    </div>
  </div>
</section>
${routeSections}
<section class="section section-tint">
  <div class="container">
    ${sectionHead('Toolkit', '配套工具模板', '路线中每个阶段的产出，都可以用这些模板直接开始。')}
    <div class="template-grid">${templateCards}</div>
  </div>
</section>`;
  add(
    'roadmap.html',
    baseLayout(u, {
      title: '系统学习路线',
      description: '三条系统学习路线：零基础 MBA 自学（12 个月）、新任管理者进阶（6 个月）、EMBA 高管决策（9 个月），含阶段教程、书籍与练习产出。',
      path: 'roadmap.html',
      page: 'roadmap',
      content: roadmapContent,
      assets,
      base,
      activeNav: 'roadmap.html'
    })
  );

  /* ---------------- 搜索页 ---------------- */
  const searchContent = `
${pageHero(u, {
  eyebrow: 'Site Search',
  title: '全站搜索',
  desc: '搜索全部教程、案例与书籍的标题、摘要、正文关键词与标签。',
  crumbs: [{ label: '首页', path: 'index.html' }, { label: '搜索' }],
  color: '#1C3856'
})}
<section class="section">
  <div class="container search-page">
    <div class="search-page-input">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
      <input type="search" id="search-page-input" placeholder="输入关键词，如「五力」「现金流」「激励」「定位」" aria-label="搜索关键词">
    </div>
    <div class="search-hot">热门：
      ${['波特五力', '现金流', 'OKR', '杜邦分析', '商业模式画布', '激励理论', 'PDCA', '定位'].map((k) => `<button class="chip" data-hot="${esc(k)}">${esc(k)}</button>`).join('')}
    </div>
    <p class="search-page-count" id="search-page-count" aria-live="polite"></p>
    <div class="search-page-results" id="search-page-results"></div>
  </div>
</section>`;
  add(
    'search.html',
    baseLayout(u, {
      title: '全站搜索',
      description: '搜索 MBA 商学研习社全部教程、商业案例与书籍导读。',
      path: 'search.html',
      page: 'search',
      content: searchContent,
      assets,
      base
    })
  );

  /* ---------------- 关于 ---------------- */
  const aboutContent = `
${pageHero(u, {
  eyebrow: 'About',
  title: '关于本站',
  desc: '一个面向职场人士、管理者与创业者的开放式商业知识平台。',
  crumbs: [{ label: '首页', path: 'index.html' }, { label: '关于本站' }],
  color: '#10243A'
})}
<section class="section">
  <div class="container about-body prose">
    <h2>我们为什么做这件事</h2>
    <p>商学院教育昂贵且稀缺，但它所传授的知识框架——战略分析、财务语言、营销逻辑、组织规律——本质上是公开的、可自学的。真正稀缺的是<strong>结构化的路径</strong>与<strong>高质量的中文讲解</strong>。MBA 商学研习社试图补上这两样：把 MBA / EMBA 的知识体系拆解为可自学的模块，每篇教程都包含原理、案例、表格与练习，让商业知识真正转化为解决问题的能力。</p>
    <h2>内容原则</h2>
    <ul>
      <li><strong>原创教学讲解</strong>：所有文章为原创性教学整理，不复制受版权保护的书籍正文、付费课程或商业案例全文。</li>
      <li><strong>诚实标注数据</strong>：案例基于公开信息做定性分析；所有演算数字均明确标注为教学模拟数据，不编造真实企业财务数据。</li>
      <li><strong>可操作优先</strong>：每篇核心教程至少包含一个案例、一个工具表格与一组练习。</li>
      <li><strong>标注理论出处</strong>：模型与理论尽量注明提出者与年代；不确定的信息不写。</li>
    </ul>
    <h2>书籍资源说明</h2>
    <p>书籍资源库只提供书籍信息、核心思想、章节导读与原创读书笔记，<strong>不提供任何未经授权的电子书下载</strong>。请通过正规渠道购买或借阅原著。</p>
    <h2 id="disclaimer">内容免责声明</h2>
    <p>本站内容仅供学习与交流，不构成任何投资建议、报考建议、法律意见或经营决策依据。文中涉及的企业分析基于公开信息的教学性解读，可能与实际情况存在偏差；教学模拟数据不对应任何真实企业。引用本站 content 请遵循 CC BY-NC 4.0 许可并注明出处。</p>
    <h2>技术与开源</h2>
    <p>本站为纯静态网站：Vite 构建、原生 JavaScript、Markdown 内容、本地 SVG 图解与本地图片，无后端、无数据库、无跟踪脚本，部署于 GitHub Pages。代码以 MIT 许可开源，欢迎提交内容改进与纠错。</p>
    <p><a class="btn btn-line" href="${site.repo}" target="_blank" rel="noopener noreferrer">访问 GitHub 仓库 →</a></p>
  </div>
</section>`;
  add(
    'about.html',
    baseLayout(u, {
      title: '关于本站',
      description: 'MBA 商学研习社的定位、内容原则、书籍资源说明与免责声明。',
      path: 'about.html',
      page: 'about',
      content: aboutContent,
      assets,
      base
    })
  );

  /* ---------------- 404 ---------------- */
  const notFoundContent = `<section class="nf-section">
  <div class="container nf-inner">
    <span class="nf-code">404</span>
    <h1>这一页不在知识体系里</h1>
    <p>链接可能已失效，或者地址输入有误。试试下面的入口，或直接搜索你要找的内容。</p>
    <div class="nf-actions">
      <a class="btn btn-gold" href="${u('index.html')}">返回首页</a>
      <a class="btn btn-line" href="${u('search.html')}">全站搜索</a>
      <a class="btn btn-line" href="${u('roadmap.html')}">学习路线</a>
    </div>
    <div class="nf-links">
      ${['mba', 'strategy', 'finance', 'books'].map((k) => `<a href="${u(k + '.html')}">${esc(categories[k]?.name || '书籍资源')}</a>`).join('')}
    </div>
  </div>
</section>`;
  add(
    '404.html',
    baseLayout(u, {
      title: '页面未找到',
      description: '您访问的页面不存在或已移动。返回首页、使用全站搜索，或从学习路线继续探索 MBA 商学研习社的系统教程与商业案例。',
      path: '404.html',
      page: '404',
      content: notFoundContent,
      assets,
      base
    })
  );

  /* ---------------- 搜索索引 ---------------- */
  const searchIndex = [];
  for (const a of articles) {
    searchIndex.push({
      t: a.title,
      u: a.path,
      c: (categories[a.category] || {}).name || a.category,
      g: a.tags,
      d: a.description,
      x: a.plainText.slice(0, 6000),
      k: a.category === 'cases' ? '案例' : '教程'
    });
  }
  for (const b of books) {
    searchIndex.push({
      t: `《${b.title}》${b.en}`,
      u: 'books.html#' + b.id,
      c: '书籍导读',
      g: [domainLabel(b.domain), b.difficulty, b.author.split('（')[0]],
      d: b.core.slice(0, 120),
      x: [b.core, ...b.chapters, b.application, b.extend].join(' ').slice(0, 3000),
      k: '书籍'
    });
  }
  for (const key of [...knowledgeOrder, 'mba', 'emba', 'cases']) {
    const c = categories[key];
    searchIndex.push({ t: c.name + ' · 知识领域', u: key + '.html', c: '知识领域', g: c.topics.slice(0, 5), d: c.tagline, x: c.intro + ' ' + c.topics.join(' '), k: '栏目' });
  }
  searchIndex.push({ t: '系统学习路线', u: 'roadmap.html', c: '学习路线', g: ['自学', '路线', '计划'], d: '三条系统学习路线', x: roadmaps.map((r) => r.name + r.goal + r.stages.map((s) => s.title + s.focus).join('')).join(' '), k: '栏目' });
  searchIndex.push({ t: '关于本站', u: 'about.html', c: '关于', g: ['免责', '开源'], d: '定位、内容原则与免责声明', x: '原创教学 公开信息 教学模拟数据 免责声明 MIT CC BY-NC', k: '栏目' });

  /* ---------------- sitemap ---------------- */
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p.path !== '404.html' && p.path !== 'search.html')
  .map((p) => {
    const a = articles.find((x) => x.path === p.path);
    return `  <url><loc>${site.url + p.path}</loc><lastmod>${a ? a.updated : today}</lastmod><changefreq>${p.path === 'index.html' ? 'weekly' : 'monthly'}</changefreq><priority>${p.path === 'index.html' ? '1.0' : a ? '0.8' : '0.6'}</priority></url>`;
  })
  .join('\n')}
</urlset>`;

  return { pages, searchIndex, sitemap, articles };
}