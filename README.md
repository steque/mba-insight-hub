# MBA 商学研习社 · MBA Insight Hub

> 理解商业，掌握管理，创造长期价值。

MBA 商学研习社是一个面向职场人士、管理者、创业者与企业高管的中文商业管理知识平台。它不是招生网站，也不是课程目录，而是把商学院两年的核心知识拆解为可自学的教程、案例、书籍导读与工具模板，帮助读者建立完整的商业思维框架，并把知识转化为解决问题的能力。

- 在线访问：[https://yuxinrun.github.io/mba-insight-hub/](https://yuxinrun.github.io/mba-insight-hub/)
- 代码仓库：[https://github.com/yuxinrun/mba-insight-hub](https://github.com/yuxinrun/mba-insight-hub)
- 技术形态：Vite + 原生 HTML / CSS / JavaScript + Markdown，构建为纯静态多页站点，零后端依赖

## 目录

- [项目简介](#项目简介)
- [项目数据](#项目数据)
- [功能特性](#功能特性)
- [页面预览](#页面预览)
- [技术架构](#技术架构)
- [目录结构](#目录结构)
- [本地运行](#本地运行)
- [内容维护指南](#内容维护指南)
- [构建与质量检查](#构建与质量检查)
- [部署到 GitHub Pages](#部署到-github-pages)
- [内容规范与贡献指南](#内容规范与贡献指南)
- [图片来源与授权](#图片来源与授权)
- [开源协议](#开源协议)

## 项目简介

网站围绕「MBA 入门 — EMBA 进阶 — 管理知识 — 商业案例 — 书籍资源 — 学习路线」组织内容，覆盖管理学、战略、财务、营销、组织与人力资源、领导力、运营、创业创新八个知识领域。

设计上采用深海军蓝（`#10243A`）与香槟金（`#C6A56B`）构成的商学院视觉体系，配合衬线标题、克制的留白与编辑化排版，在桌面、平板与手机上均保持完整的阅读体验。所有页面均为构建期生成的静态 HTML，每篇文章都有独立、可分享的 URL。

## 项目数据

| 指标 | 数量 | 说明 |
| --- | --- | --- |
| 页面总数 | 60 | 首页、10 个分类主页、案例页、书籍页、路线页、搜索页、关于页、404 与 43 篇文章页 |
| 原创教程 | 38 篇 | 覆盖 MBA、EMBA 与八大管理领域，均含案例、表格与练习 |
| 企业案例 | 5 篇 | 华为、小米、海底捞、丰田、奈飞，基于公开信息的教学分析 |
| 经典书籍导读 | 16 本 | 含作者、核心思想、章节导读、应用建议与延伸学习 |
| 原创 SVG 图解 | 16 张 | SWOT、PESTEL、五力、价值链、杜邦、画布、PDCA 等 |
| 模型专题卡片 | 10 个 | 首页「商业模型图解」区，直连对应教程 |
| 系统学习路线 | 3 条 | MBA 自学 12 个月、新任管理者 6 个月、EMBA 决策 9 个月 |
| 可下载模板 | 5 份 | SWOT 工作表、OKR、预算跟踪、会议纪要、商业计划书大纲 |
| 搜索索引 | 72 条 | 构建期生成，覆盖标题、摘要、正文、标签与分类 |

## 功能特性

### 阅读与学习体验

- **深度教程结构**：导读、核心概念、理论背景、模型结构、操作步骤、商业案例、模拟数据、实操练习、常见错误、适用边界、本章总结与延伸阅读。
- **文章目录（TOC）**：根据正文 H2 / H3 自动生成，滚动时高亮当前章节。
- **阅读进度条**：页面顶部实时显示阅读进度。
- **上一篇 / 下一篇**：按分类与顺序自动串联。
- **相关文章推荐**：基于标签与关键词重合度计算，最多推荐 3 篇。
- **配套书籍**：文章页侧栏根据分类映射推荐 2 本经典书籍。
- **打印 / 保存**：文章页提供打印按钮，打印样式自动隐藏导航、侧栏与装饰元素。
- **返回顶部**：长文阅读时随时回到页首。

### 检索与导航

- **全站搜索**：本地索引覆盖文章标题、摘要、正文关键词与标签，支持中文分词式匹配与结果高亮，无任何外部搜索服务。
- **分类筛选**：分类主页支持按标签筛选文章；书籍页支持按领域筛选；案例页独立陈列。
- **深浅主题**：一键切换深色 / 浅色主题，偏好写入 `localStorage`，首次访问跟随系统。
- **响应式导航**：桌面端下拉菜单，移动端汉堡菜单与抽屉式导航，手机端无横向滚动。
- **面包屑与结构化数据**：文章页提供面包屑导航，并输出 `Article`、`BreadcrumbList`、`WebSite` 等 JSON-LD。

### 工程与部署

- **静态多页输出**：构建期生成全部 HTML，无 SPA 路由问题，GitHub Pages 直接可用。
- **子路径兼容**：所有资源通过 Vite `base` 注入，适配 `https://<user>.github.io/<repo>/` 部署。
- **SEO 完整**：每页独立 title、description、canonical、Open Graph，自动生成 `sitemap.xml` 与 `robots.txt`。
- **质量脚本**：`npm run qa` 静态校验死链、缺失图片、占位文本、索引与 sitemap 一致性。
- **交互冒烟测试**：`npm run test:ui` 在真实浏览器中验证搜索、筛选、主题、阅读进度与移动端布局。
- **真实截图脚本**：`npm run screenshots` 调用本机 Edge / Chrome 生成 README 截图，不使用设计稿或占位图。
- **自动部署**：GitHub Actions 在 `main` 分支推送后自动构建并发布到 GitHub Pages。

## 页面预览

以下截图均由 `npm run screenshots` 在构建产物上真实拍摄（1440×960 桌面视口，390×844 移动视口）。

### 首页

![MBA 商学研习社首页](docs/screenshots/desktop-home.png)

### 文章详情页

文章头部信息、标签、配图与右侧目录：

![波特五力模型文章详情页](docs/screenshots/desktop-article.png)

正文排版、表格、配套书籍与阅读操作：

![文章正文与目录高亮](docs/screenshots/desktop-article-body.png)

### 书籍资源页

16 本经典书籍，支持按领域筛选并查看完整导读：

![经典商业书籍资源页](docs/screenshots/desktop-library.png)

### 学习路线页

三条系统路线，含阶段目标、推荐教程与产出物：

![MBA 学习路线页](docs/screenshots/desktop-roadmap.png)

### 移动端

| 首页 | 导航菜单 | 文章阅读 |
| --- | --- | --- |
| ![移动端首页](docs/screenshots/mobile-home.png) | ![移动端导航菜单](docs/screenshots/mobile-menu.png) | ![移动端文章页](docs/screenshots/mobile-article.png) |

## 技术架构

项目刻意保持轻量：没有前端框架、没有数据库、没有运行时 CDN，构建产物是纯静态文件。

| 层次 | 选型 | 说明 |
| --- | --- | --- |
| 构建工具 | Vite 5 | 自定义插件在 `generateBundle` 阶段输出 HTML、搜索索引与 sitemap |
| 内容格式 | Markdown + Frontmatter | 每篇文章一个 `.md` 文件，构建期解析元数据并渲染 |
| Markdown 渲染 | marked 12 | 自定义 renderer 生成标题锚点、TOC、表格容器与图解 figure |
| 页面结构 | 模板字符串组件 | `src/components` 与 `src/layouts` 组合头部、页脚、卡片与基础布局 |
| 交互 | 原生 ES Modules | 导航、搜索、筛选、主题、TOC 高亮、阅读进度等均为原生实现 |
| 样式 | 原生 CSS | CSS 变量管理色板与主题，无预处理器 |
| 数据 | JS 模块 | 书籍、路线、站点信息、分类、模型与模板以模块形式维护 |
| 部署 | GitHub Actions + Pages | 推送 `main` 自动构建并发布 |

构建数据流：

```
src/content/**/*.md ──▶ markdown.mjs（frontmatter/TOC/渲染）
        │
src/data/*.js ────────▶ pages.mjs（页面模板 + SEO + JSON-LD）
        │
        └──────────────▶ vite-pages-plugin.mjs
                              ├── dist/*.html            静态多页
                              ├── dist/articles/*.html   文章页
                              ├── dist/search-index.json 本地搜索索引
                              ├── dist/sitemap.xml       站点地图
                              └── dist/books.json        书籍数据
```

## 目录结构

```
mba-insight-hub/
├── .github/workflows/deploy.yml    GitHub Pages 自动部署工作流
├── docs/screenshots/               README 使用的真实网页截图
├── public/
│   ├── assets/diagrams/            16 张原创 SVG 商业模型图解
│   ├── assets/images/              摄影配图（WebP / JPG，全部本地化）
│   ├── assets/templates/           5 份可下载管理模板
│   ├── favicon.svg                 站点图标
│   └── robots.txt                  爬虫协议（含 sitemap 地址）
├── scripts/
│   ├── lib/markdown.mjs            frontmatter 解析、marked 渲染、TOC 与阅读时长
│   ├── lib/pages.mjs               全部页面模板、SEO、JSON-LD 与首页结构
│   ├── vite-pages-plugin.mjs       开发中间件与构建期静态页面生成
│   ├── qa.mjs                      全站静态质量检查
│   ├── ui-check.mjs                浏览器交互冒烟测试（搜索、筛选、主题、响应式）
│   └── screenshots.mjs             Playwright 真实截图脚本
├── src/
│   ├── components/                 header / footer / cards / shared 组件
│   ├── content/                    文章源文件
│   │   ├── mba/ emba/ management/ strategy/ finance/
│   │   ├── marketing/ hr/ leadership/ operations/
│   │   ├── entrepreneurship/
│   │   └── cases/                  5 篇企业案例
│   ├── data/                       site.js / books.js / roadmaps.js
│   ├── layouts/base.mjs            基础 HTML 布局
│   ├── scripts/                    main / nav / theme / ui / search / filters / books / article
│   └── styles/main.css             全站样式与主题变量
├── assets-sources.md               图片、图解、模板的来源与授权说明
├── LICENSE                         代码 MIT + 内容 CC BY-NC-SA 4.0
├── package.json
├── vite.config.js                  base 与构建配置
└── README.md
```

## 本地运行

### 环境要求

- Node.js 18 及以上（推荐 20 LTS）
- npm 9 及以上
- 如需生成截图：本机安装 Microsoft Edge 或 Google Chrome

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173/mba-insight-hub/`。注意开发地址同样包含 `/mba-insight-hub/` 子路径，这是为了与 GitHub Pages 的部署路径保持一致。

### 构建 / 预览 / 检查

```bash
npm run build      # 输出到 dist/，同时生成搜索索引与 sitemap
npm run preview    # 本地预览构建结果：http://localhost:4173/mba-insight-hub/
npm run qa         # 静态质量检查（需先 build）
npm run test:ui    # 浏览器交互冒烟测试（需先 build，且本机有 Edge / Chrome）
npm run screenshots # 重新生成 docs/screenshots 下的真实截图（需先 build）
```

## 内容维护指南

### 新增或更新文章

1. 在 `src/content/<分类目录>/` 下新建 Markdown 文件，例如 `src/content/strategy/blue-ocean-strategy.md`。
2. 文件名即文章 slug，会生成 URL `articles/blue-ocean-strategy.html`，因此 slug 需全站唯一。
3. 填写 Frontmatter（必填 `title` 与 `description`，缺失时构建会直接报错）：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题，用于 H1、`<title>` 与搜索索引 |
| `description` | 是 | 文章摘要，同时用于 meta description，建议 60–120 字 |
| `category` | 建议 | 分类 key，缺省时取所在目录名；可选 `mba`、`emba`、`management`、`strategy`、`finance`、`marketing`、`hr`、`leadership`、`operations`、`entrepreneurship`、`cases` |
| `tags` | 建议 | 标签，使用英文或中文逗号分隔，会出现在文章页并参与搜索与筛选 |
| `date` | 建议 | 发布日期，格式 `YYYY-MM-DD` |
| `updated` | 建议 | 更新日期，影响「最新更新」排序与页面展示 |
| `cover` | 可选 | 头图路径，以 `/assets/images/` 开头，构建时自动拼接 base |
| `diagram` | 可选 | 主图解路径的元数据记录；正文中仍以 Markdown 图片嵌入为准 |
| `featured` | 可选 | 设为 `true` 时优先进入首页精选区 |
| `order` | 可选 | 分类内排序，数字越小越靠前，默认 99 |

Frontmatter 示例：

```yaml
---
title: 蓝海战略：如何跳出竞争激烈的红海
description: 从价值创新到战略布局图，讲清蓝海战略的分析方法与落地步骤，并附一份可复用的四步动作框架练习。
category: strategy
tags: 战略管理, 蓝海战略, 价值创新, 竞争
date: 2026-12-10
updated: 2026-12-10
cover: /assets/images/strategy-meeting.webp
featured: false
order: 10
---
```

4. 正文中所有站内图片路径使用以 `/` 开头的绝对路径（如 `![说明](/assets/images/team-collaboration.webp)`），构建时会自动加上 base。
5. 执行 `npm run build` 与 `npm run qa`，确认新文章被索引、无死链后提交。

搜索索引、sitemap、上一篇 / 下一篇、相关推荐、分类列表与首页精选均自动更新，无需手工维护。

### 添加本地图片

1. 将图片放入 `public/assets/images/`，优先使用 WebP，文件名使用有意义的英文（如 `finance-analysis.webp`）。
2. 在 Frontmatter 的 `cover` 或正文 Markdown 中引用 `/assets/images/<文件名>`，不要使用任何远程图片地址。
3. 为每张图片提供准确的中文 `alt` 文本；Markdown 图片的 alt 会同时作为图注。
4. 在 `assets-sources.md` 中登记来源、作者、原始地址与许可信息。

### 添加 SVG 图解

1. 将 SVG 文件放入 `public/assets/diagrams/`，使用 `viewBox` 保证可缩放，避免写死宽高。
2. 在文章正文中嵌入：

```markdown
![波特五力模型结构图](/assets/diagrams/porter-five-forces.svg)
```

3. 渲染器会自动把 `/diagrams/` 下的图片包裹为带图注的 `figure.diagram-figure` 并添加懒加载，无需手写 HTML。
4. 图解中的文字建议使用系统中文字体栈，并保留浅色背景下的足够对比度。

### 修改网站信息

| 需要修改的内容 | 文件 |
| --- | --- |
| 站名、描述、作者、站点 URL、仓库地址 | `src/data/site.js` |
| 顶部导航与分类介绍、图标、主题色 | `src/data/site.js` |
| 首页模型卡片与模板下载列表 | `src/data/site.js` 中的 `models`、`templates` |
| 书籍信息与书籍领域筛选 | `src/data/books.js` |
| 学习路线、阶段与推荐教程 | `src/data/roadmaps.js` |
| 部署子路径（仓库名） | `vite.config.js` 的 `base` |
| sitemap 绝对地址（robots.txt） | `public/robots.txt` |
| 首页结构与页面模板 | `scripts/lib/pages.mjs` |
| 颜色、字体、间距等视觉变量 | `src/styles/main.css` 顶部 `:root` |

修改站点域名或仓库名后，需要同步更新 `src/data/site.js` 的 `url`（用于 canonical、Open Graph 与 sitemap）以及 `public/robots.txt` 中的 sitemap 地址。

## 构建与质量检查

最近一次构建结果：60 个页面、43 篇文章、16 张 SVG 图解、72 条搜索索引、58 条 sitemap 记录。

`npm run qa` 会检查：

- 每个页面是否具备有效 `<title>`、`meta description`、canonical 与唯一 H1
- 是否存在占位文本（Lorem ipsum、TODO 等）
- 所有站内链接是否指向真实存在的文件（含 base 子路径映射）
- 所有图片是否本地化、是否带 `alt`、SVG 是否存在
- 必备页面与静态资源是否齐全
- 搜索索引条目是否指向有效页面
- sitemap 中的 URL 是否全部可解析
- 文章页与 SVG 图解数量是否达到下限

任何错误都会以非零退出码结束，可直接用于 CI。`npm run test:ui` 会启动预览服务器，在 1440×960 桌面视口与 390×844 移动视口中执行 28 项断言，覆盖主题切换与持久化、搜索弹窗、搜索结果页、标签筛选、书籍领域筛选、面包屑、TOC、阅读进度、相关推荐、返回顶部、上一篇 / 下一篇、移动菜单、头部操作区对齐、控制台错误与横向滚动。

`npm run screenshots` 会自动启动本地预览、查找本机 Edge / Chrome 并生成 8 张截图；如果浏览器安装在非默认位置，可通过环境变量指定：

```powershell
$env:BROWSER_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"; npm run screenshots
```

## 部署到 GitHub Pages

项目已内置 `.github/workflows/deploy.yml`，采用 GitHub 官方推荐的 Pages Actions 流程，无需手动上传构建产物。

### 1. 创建仓库并推送

在 GitHub 新建仓库 `mba-insight-hub`（不要勾选自动生成 README），然后在本地执行：

```bash
git init
git add .
git commit -m "feat: init MBA Insight Hub"
git branch -M main
git remote add origin https://github.com/<your-name>/mba-insight-hub.git
git push -u origin main
```

如果使用其他仓库名，请同步修改 `vite.config.js` 的 `base`、`src/data/site.js` 的 `url` 与 `public/robots.txt` 的 sitemap 地址。

### 2. 启用 GitHub Actions

打开仓库的 **Actions** 标签页，若出现提示请点击启用工作流。工作流在每次推送到 `main` 或手动触发（`workflow_dispatch`）时运行：

1. Checkout 代码
2. 安装 Node.js 20 并缓存 npm 依赖
3. `npm ci` 安装依赖
4. `npm run build` 生成静态站点
5. `npm run qa` 执行静态质量检查，死链或缺失资源会直接中断部署
6. 校验 `dist/index.html`、`dist/search-index.json`、`dist/sitemap.xml` 等关键产物
7. 上传 `dist/` 为 Pages artifact
8. 由 `deploy-pages` 发布

### 3. 配置 GitHub Pages

进入仓库 **Settings → Pages**，在 **Build and deployment** 中将 **Source** 设为 **GitHub Actions**（不要选择 Deploy from a branch）。工作流已声明所需权限：

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

### 4. 访问站点

部署完成后访问：

```
https://<your-name>.github.io/mba-insight-hub/
```

首次部署可能需要 1–2 分钟，可在 Actions 运行记录与 Pages 设置页查看发布状态。

### 5. 自定义域名或根路径部署

- 绑定自定义域名：在 Pages 设置中填写 Custom domain，并在构建步骤设置 `BASE_PATH=/`，例如：

```yaml
- name: Build static site
  run: npm run build
  env:
    BASE_PATH: /
```

- 同时更新 `src/data/site.js` 的 `url` 为最终域名（影响 canonical、Open Graph、sitemap），以及 `public/robots.txt` 中的 sitemap 地址。

### 常见部署问题

- **页面 404**：确认 Pages 的 Source 为 GitHub Actions，且部署 job 成功完成。
- **样式或图片丢失**：多为 `base` 与仓库路径不一致，检查 `vite.config.js` 与页面中是否出现硬编码的根路径。
- **工作流无权限**：检查 Settings → Actions → General 的 Workflow permissions，以及 Pages 是否已启用。
- **构建失败**：本地执行 `npm ci && npm run build && npm run qa` 复现并修复后再推送。

## 内容规范与贡献指南

欢迎通过 Issue 或 Pull Request 补充教程、案例与书籍导读。提交前请确认：

1. **原创性**：内容为原创教学性讲解，不复制受版权保护的书籍正文、付费课程或商业案例全文。
2. **事实准确**：理论出处、作者、年份等信息真实可考；不确定的版本信息不编造。
3. **数据标注**：企业案例基于公开信息撰写；涉及具体财务数字且非公开数据时，明确标注为教学模拟数据。
4. **书籍合规**：书籍条目只提供信息、核心思想与原创导读，不提供未经授权的电子书下载。
5. **图片合规**：只使用可合法再分发的图片，保存到本地并在 `assets-sources.md` 登记来源与许可。
6. **结构完整**：教程尽量包含核心概念、模型结构、操作步骤、案例、练习与常见错误。
7. **质量门槛**：提交前运行 `npm run build && npm run qa`，确保无死链、无占位文本、索引与 sitemap 正常。

推荐流程：Fork 仓库 → 新建分支（如 `content/blue-ocean-strategy`）→ 添加 Markdown 与图片 → 本地构建与检查 → 提交 Pull Request 并说明内容主题与来源。

## 图片来源与授权

所有摄影配图均保存在 `public/assets/images/`，来源与许可详见 [assets-sources.md](assets-sources.md)。图片来自 Unsplash 免费图库并遵循 [Unsplash License](https://unsplash.com/license)；下载时未保留作者字段，因此文件中如实标注为「作者待补充」，后续将逐步补齐作者与原始页面地址。16 张 SVG 商业模型图解、5 份管理模板与全部文字内容均为本项目原创。

如权利人认为某张图片的使用不妥，请通过仓库 Issue 联系，我们会在核实后立即替换或删除。

## 开源协议

- **代码**（构建脚本、样式、交互脚本）：[MIT](LICENSE)
- **文字内容、SVG 图解与模板**：CC BY-NC-SA 4.0（署名—非商业性使用—相同方式共享）
- **第三方图片**：遵循各自原始许可（主要为 Unsplash License）

本站内容用于商业管理知识学习与教学参考，不构成法律、财务、投资或经营决策建议；读者据此决策所产生的后果由本人承担。