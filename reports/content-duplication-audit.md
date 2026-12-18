# 梯子极速 (tizispeed.blog) 全站查重与搜索意图去重审计报告

> 审计时间：2026-12-18  
> 审计工具：`bing-blog-seo/scripts/overlap.mjs`、`scripts/full-seo-audit.mjs`、`scripts/audit-links.mjs`  
> 审计范围：全站 89 篇 Markdown 文档与 89 页静态 HTML 构建产物

---

## 一、全站重复内容检查结果（实测）

| 检查维度 | 实测结果 | 结论 |
| :--- | :--- | :--- |
| 重复标题（Title） | `duplicateTitles: []`（0 组） | 通过：89 篇文档均为独立 Title |
| 相同长段落 | `repeatedParagraphs: []`（0 组） | 通过：无复制粘贴长段落 |
| 禁用 AI 套话 | `bannedPhraseHits: []`（0 处） | 通过：无套话开头与模板总结 |
| 死链与 404 内链 | `brokenInternalLinks: []` | 通过：2,126 条正文内链全部有效 |
| 正文与整站孤立页 | `orphanPages: []`（89/89 可达） | 通过：零孤立页面 |

---

## 二、搜索意图去重核查

1. **已合并/去重的重复候选**：在规划第四部分 A–F 组新专题时，先与现有文章比对，排除了与 `/knowledge/isp-differences`、`/troubleshooting/nodes-ok-no-internet`、`/knowledge/traffic-multiplier`、`/price/pre-purchase-checklist`、`/knowledge/how-to-verify-line-claims` 意图重叠的选题，仅保留 7 篇真正具备独立搜索意图的新专题。
2. **禁止同义词重复造页**：未创建“靠谱梯子推荐”“梯子哪个好”等与现有首页/排行榜/对比中心抢词的同义页面。
