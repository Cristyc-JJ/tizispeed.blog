---
title: DNS 泄漏、WebRTC 泄漏检测与订阅链接防泄露安全指南
description: 讲解 DNS 泄漏与 WebRTC IP 泄漏的检测原理、订阅链接 Token 泄露后果、公共 Wi-Fi 使用代理安全规范及隐私政策核查要点。
---

# DNS 泄漏、WebRTC 泄漏检测与订阅链接防泄露安全指南

**直接回答**：即使开启了代理客户端，如果本地浏览器仍把 DNS 请求发给国内运营商（**DNS 泄漏**）或通过浏览器音视频通信接口暴露真实本地公网 IP（**WebRTC 泄漏**），就可能导致分流失效或暴露真实网络来源；同时，**订阅链接本身等同于你的账号凭证**，一旦泄露给第三方测速网站或他人，可能导致流量被盗用或账号被封禁。

## 一、三大安全与隐私隐患检测方法

1. **DNS 泄漏检测与修补**：
   - **原理**：若客户端未接管本地 DNS，浏览器会先用本地运营商 DNS 解析海外域名。
   - **修补**：在 Clash Verge Rev 中保持 `Fake-IP` 或远端加密 DNS（DoH/DoT）开启；遇到特定站点仍走本地解析时参考 [DNS 异常排查](/troubleshooting/dns-and-split-issues)。
2. **WebRTC 泄漏检测与修补**：
   - **原理**：现代浏览器的 WebRTC 功能可能绕过 HTTP 代理直接探测本地网卡 IP。
   - **修补**：可在浏览器设置或隐私扩展中限制 WebRTC 仅使用默认路由，或开启客户端 **TUN 模式** 在虚拟网卡层统一接管流量。
3. **订阅链接防泄露**：
   - 切勿把个人订阅链接粘贴到来源不明的“在线测速/节点转换”第三方网页。如怀疑泄露，立即登录品牌面板点击**“重置订阅链接”**。

## 二、公共 Wi-Fi 与服务商隐私政策核查

在机场、咖啡馆等公共 Wi-Fi 下使用代理时，优先选择支持 `TLS / VLESS / Trojan` 加密的节点（如注重无日志与隐私优先的 [可信云](/brands/kexinyun)），并避免在 `HTTP` 明文页面复用常用主密码。可同时参考本站 [隐私政策说明](/about/privacy)。

<ArticleRelated :items="[
  { category: '知识总览', title: '返回速度与线路知识库', href: '/knowledge/' },
  { category: 'DNS排查', title: 'DNS 异常怎么排查？', href: '/troubleshooting/dns-and-split-issues' },
  { category: '隐私品牌', title: '可信云（无日志隐私优先）评测', href: '/brands/kexinyun' },
  { category: '域名核验', title: '品牌更换域名与虚假住宅IP识别', href: '/knowledge/brand-domain-and-price-verification' }
]" />
