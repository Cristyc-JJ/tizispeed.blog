---
title: iOS 订阅配置与常见问题：Shadowrocket 更新失败与分流设置
description: 解答 iPhone/iPad 使用 Shadowrocket 时的订阅更新超时、节点列表空白、后台断流与规则分流常见配置问题。
---

# iOS 订阅配置与常见问题：Shadowrocket 更新失败与分流设置

**直接回答**：iPhone 端使用 Shadowrocket（小火箭）时，90% 的配置问题集中在**未切换至「配置（Config）」路由模式**、**未开启「打开时更新订阅」**以及**复制了非 Shadowrocket 通用格式的面板网址**。

## 四大高频问题速查

1. **导入后节点列表为空**：确认复制的是面板内的「Shadowrocket 订阅链接」或「通用订阅链接」，而非网页端后台地址。
2. **点击更新订阅提示超时**：开启 Shadowrocket 设置 → 订阅 → 勾选「通过代理更新」，先连上一个可用节点后再刷新订阅。
3. **国内 App 打开变慢**：检查首页「全局路由」是否误选成了「代理（Proxy）」，改回 **「配置（Config）」** 即可让国内流量直连。
4. **锁屏后断线**：属于 iOS 系统省电机制正常现象，解锁亮屏后通常自动重连；如需保持稳定，确保节点本身无高丢包（详见 [iPhone Shadowrocket 基础教程](/clients/ios-shadowrocket)）。

<ArticleRelated :items="[
  { category: 'iOS基础', title: 'iPhone 客户端选择与 Shadowrocket 教程', href: '/clients/ios-shadowrocket' },
  { category: '排障手册', title: '订阅更新失败怎么办？', href: '/troubleshooting/subscription-failed' },
  { category: '品牌评测', title: '神行加速（移动端切换优化）评测', href: '/brands/shenxing' },
  { category: '客户端库', title: '返回客户端教程总览', href: '/clients/' }
]" />
