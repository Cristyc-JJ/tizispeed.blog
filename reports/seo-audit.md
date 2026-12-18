# 梯子极速 (tizispeed.blog) 全站 SEO 审计报告

> 审计时间：2026-12-18  
> 审计范围：`docs/**/*.md`（60 篇）与 `docs/.vitepress/dist/**/*.html`（60 页）  
> 实际启用技能：`bing-blog-seo`、`seo-audit`、`schema`、`ai-seo`、`content-strategy`、`site-architecture`、`link-building`、`copywriting`（配合本地脚本 `scripts/full-seo-audit.mjs`、`overlap.mjs`、`check.mjs`）。

---

## 一、技术 SEO 基线核查结果（实测）

| 检查项 | 实测结果 | 状态 | 涉及路径/说明 |
| :--- | :--- | :--- | :--- |
| 页面总数 | 60 篇 Markdown / 60 页 HTML | 正常 | `docs/` 与 `docs/.vitepress/dist/` |
| Canonical 规范链接 | 60/60 均含 `<link rel="canonical">` | 正常 | `docs/.vitepress/config.mts` |
| Robots.txt | 存在且允许抓取，指向 Sitemap | 正常 | `docs/public/robots.txt` |
| Sitemap.xml | 已生成且映射全部 60 页 | 正常 | `docs/.vitepress/dist/sitemap.xml` |
| 死链与孤立页 | `brokenLinksCount: 0`, `orphanPages: []` | 正常 | `scripts/full-seo-audit.mjs` |
| 图片 Alt | `missingAltCount: 0` | 正常 | 全部品牌 Logo 均含 Alt |
| Pagefind 搜索 | 已索引 60 页、9,454 词条 | 正常 | `docs/.vitepress/dist/pagefind/` |
| 重复标题/长段落 | `duplicateTitles: []`, `repeatedParagraphs: []` | 正常 | `bing-blog-seo/scripts/overlap.mjs` |

---

## 二、真实存在的问题与修复方案（按优先级排序）

### P0（必须修复）：核心文章有效正文深度严重不足
- **问题描述**：经 `scripts/full-seo-audit.mjs` 精确剥离 Frontmatter、HTML 标签、Markdown 语法、URL 与代码块后统计，当前 60 篇文档**全部低于 5000 个有效中文字符**（平均 `364` 字，最高仅 `1,126` 字）。
- **影响**：难以在 Bing 与 Google 建立权威主题深度（Topical Authority），且缺少充足的语境承接多维度内链与 GEO/AEO 直接引用。
- **修复方案**：按 62 篇矩阵规划逐批扩充升级现有文章并补齐缺失选题，确保每篇核心文章达到 **5,000+ 有效中文正文字符**，同时严格禁止同义反复与虚构测速/价格。

### P0（必须修复）：首批 62 篇矩阵尚缺 19 篇目标页面
- **问题描述**：对照 62 篇规划，A 组（12 品牌评测）已存在；B 组（对比）缺 2 篇；C 组（线路知识）缺 5 篇；D 组（选购与价格）缺 7 篇；E 组（客户端）缺 3 篇；F 组（故障排查）缺 4 篇（注：部分已覆盖主题需在原 URL 升级，避免重复创建）。
- **修复方案**：在不破坏现有 URL 的前提下，升级原有页面并新增缺失的独立意图 URL，建立 `data/keyword-map.json` 防止同站关键词内耗。

### P1（建议优化）：JSON-LD 结构化数据类型不完整
- **问题描述**：`docs/.vitepress/config.mts` 当前仅输出 `Organization`、`WebSite`、`BreadcrumbList` 与简化版 `Article`（缺少 `datePublished`、`dateModified`、`author`），尚未针对 `/ranking/` 输出 `ItemList`，尚未针对教程页输出 `HowTo`，尚未针对真实 FAQ 输出 `FAQPage`。
- **修复方案**：升级 `docs/.vitepress/config.mts` 的 `transformHead`，按页面路径精确注入 `Article`（含真实发布/修改日期）、`ItemList`（12 家品牌）、`HowTo`（教程页）与 `FAQPage`（含真实问答的页面）。

### P1（建议优化）：内部链接缺乏系统化双向映射与锚文本多样性检查
- **问题描述**：当前仅依赖页脚与 `<ArticleRelated />`，正文语境中缺少系统化的“所属支柱页 + 同专题 2–4 篇 + 关联品牌 1–2 篇 + 技术知识 1 篇 + 下一步阅读”结构，且缺乏自动化锚文本重复与死链检查脚本。
- **修复方案**：建立 `data/internal-link-map.json` 并开发 `scripts/audit-links.mjs` 自动检测 404 内链、孤立页、锚文本重复与堆积。
