# 梯子极速 (tizispeed.blog) 爬虫诊断与 SEO 问题清单

> 基准数据：`reports/crawl-before.csv`（2026-12-18 实测本地预览 `http://127.0.0.1:49173/`）  
> 线上域名检查：`https://tizispeed.blog/` 返回 `ERROR: ENOTFOUND`（尚未部署至公网 DNS，本报告如实记录，不假装完成线上抓取）。

---

## P0 / P1（抓取与索引基线）
- **本地预览全量可达**：82 / 82 个 URL 均返回 `HTTP 200`，`brokenCount: 0`，`notDiscoveredFromHome: []`，`sitemapCount: 82`，`robots.txt` 正常。
- **待上线事项（P1）**：正式域名 `https://tizispeed.blog/` 当前 DNS 未解析，需在部署 Cloudflare Pages 后再次执行线上实爬验证。

## P2（内部链接与锚文本质量）
1. **正文区孤立页面（`mainOrphans`）**：`scripts/real-crawler.mjs` 发现以下 8 个页面仅在页眉/页脚/侧边栏出现，在正文 `<main>` 内入站内链数为 `0`：
   - `/knowledge/`、`/tutorials/`、`/search`、`/about/`、`/about/privacy`、`/about/terms`、`/about/disclaimer`、`/about/correction`
   - **修复方案**：在 `/2026/`、`/beginner/`、`/clients/`、`/about/` 等对应正文区块中补充自然语境链接。
2. **通用锚文本**：`scripts/audit-links.mjs` 检出全站存在 `"查看详情"` 通用锚文本（位于排行榜/对比表格），已计划替换为更具语义的锚文本（如 `"查看品牌评测"`）。

## P3（内容深度、新专题缺口与意图细化）
1. **知识缺口（Part 4 A–F 组）**：缺少针对「DNS/TCP/TLS 握手区别」「IPv4/IPv6/MTU/QUIC」「路由器与办公网」「流量刷新与到期」「DNS/WebRTC 泄漏」「部分网站/图片异常」「域名更换与虚假住宅 IP 核验」的独立深度页面。
2. **有效正文深度**：当前 82 页正文中文字符数均未达 5,000 字，需持续扩展高质量长文并如实统计。
