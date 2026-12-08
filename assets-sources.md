# 图片来源与许可说明（Assets Sources）

本文件记录 `public/assets/` 下图片与图解的来源、许可与使用范围。

## 一、授权原则

1. 站点不引用远程图片，所有资源均保存在仓库内；
2. 位图优先选择可免费商用的图库（Unsplash / Pexels 等），并遵守其许可；
3. 图解（`public/assets/diagrams/*.svg`）为本项目原创绘制，随项目一同授权；
4. 不使用来源不明、需付费授权或仅限编辑用途的商业图片。

## 二、摄影图片（public/assets/images/）

下表列出各图片的用途、图库来源与许可。首版图片由编辑从 Unsplash / Pexels 的免费图库检索下载并转换为 WebP，**下载时未在文件中保留作者字段**。作者与原始页面待补充；贡献者如能提供准确的摄影者与原始链接，欢迎提交 PR 完善本表。

| 文件 | 内容主题 | 使用位置 | 图库来源 | 许可 |
| --- | --- | --- | --- | --- |
| `hero-business-school.webp` | 现代商学院建筑与校园 | 首页 Hero 背景 | Unsplash 免费图库 | Unsplash License |
| `corporate-boardroom.webp` | 企业董事会 / 高管会议 | EMBA 分类、文章封面 | Unsplash 免费图库 | Unsplash License |
| `strategy-meeting.webp` | 商业战略讨论 | 战略类文章封面 | Unsplash 免费图库 | Unsplash License |
| `team-collaboration.webp` | 团队协作办公 | 管理学、组织文化文章 | Unsplash 免费图库 | Unsplash License |
| `leadership-discussion.webp` | 管理者一对一面谈 | 领导力、人力资源文章 | Unsplash 免费图库 | Unsplash License |
| `marketing-workshop.webp` | 营销工作坊 | 市场营销类文章 | Unsplash 免费图库 | Unsplash License |
| `finance-analysis.webp` | 财务分析与报表 | 财务类文章 | Unsplash 免费图库 | Unsplash License |
| `operations-modern.webp` | 现代工厂与运营现场 | 运营管理类文章 | Unsplash 免费图库 | Unsplash License |
| `startup-innovation.webp` | 创业团队与创新空间 | 创业创新类文章 | Unsplash 免费图库 | Unsplash License |
| `books-library.webp` | 图书馆与商业书籍 | 书籍资源页 | Unsplash 免费图库 | Unsplash License |
| `og-cover.jpg` | 站点社交分享封面（由上述图片合成） | Open Graph 分享图 | 本项目自制 | 随项目授权 |

### 关于 Unsplash License

- 允许免费用于商业与非商业用途；
- 无需强制署名（但署名是良好实践）；
- 不得将照片原样转售，或用于建立同类图库服务；
- 许可全文：<https://unsplash.com/license>

> 如后续需要严格的逐张署名，请在上表补充「摄影者 / 原始页面 URL」两列，并在页脚增加统一署名说明。

## 三、SVG 图解（public/assets/diagrams/）

以下 16 张图解由本项目使用原生 SVG 手工绘制，配色与站点设计系统一致，可自由缩放：

| 文件 | 对应模型 / 主题 | 配套教程 |
| --- | --- | --- |
| `mba-knowledge-map.svg` | MBA 八大知识领域 | `articles/mba-knowledge-system.html` |
| `mba-learning-path.svg` | MBA 四阶段学习路线 | `roadmap.html` |
| `emba-capability.svg` | EMBA 能力进阶 | `articles/leadership-development.html` |
| `swot.svg` | SWOT 四象限 | `articles/swot-analysis.html` |
| `pestel.svg` | PESTEL 六维模型 | `articles/pestel-analysis.html` |
| `porter-five-forces.svg` | 波特五力 | `articles/porter-five-forces.html` |
| `bcg-matrix.svg` | 波士顿矩阵 | `articles/competitive-strategies.html` |
| `business-model-canvas.svg` | 商业模式画布 | `articles/business-model-canvas.html` |
| `stp.svg` | STP 营销模型 | `articles/stp-strategy.html` |
| `marketing-4p.svg` | 4P 营销组合 | `articles/marketing-4p-4c.html` |
| `pdca.svg` | PDCA 循环 | `articles/pdca-continuous-improvement.html` |
| `financial-statements.svg` | 财务三表关系 | `articles/three-financial-statements.html` |
| `dupont.svg` | 杜邦分析 | `articles/roe-dupont-analysis.html` |
| `value-chain.svg` | 企业价值链 | `articles/value-chain-analysis.html` |
| `org-structure.svg` | 组织结构 | `articles/organization-structure-design.html` |
| `strategy-execution.svg` | 战略执行流程 | `articles/strategy-execution.html` |

## 四、工具模板（public/assets/templates/）

以下模板为原创内容，采用与站点文章相同的 CC BY-NC-SA 4.0 许可：

- `swot-analysis-template.md`
- `okr-template.csv`
- `monthly-budget-template.csv`
- `meeting-notes-template.md`
- `business-plan-outline.md`

## 五、字体

站点不加载远程字体，正文字体使用系统字体栈（PingFang SC / Microsoft YaHei / Noto Sans SC 等），不存在字体授权问题。

## 六、侵权处理

如权利人认为本站内容侵犯其权益，请通过仓库 Issues 联系，我们会在核实后 48 小时内处理（删除或替换素材）。