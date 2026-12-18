---
title: 节点显示正常却无法访问网络怎么办？代理接管与 DNS 修复
description: 解决客户端节点测速有延迟、开关已打开但浏览器依然打不开任何海外网站的常见问题。
---

# 节点显示正常却无法访问网络怎么办？代理接管与 DNS 修复

**直接回答**：节点延迟显示正常（例如 40ms–80ms），说明客户端到节点服务器本身的 TCP/UDP 连通性是通的；此时浏览器依然无法访问海外网站，95% 是因为**系统代理未真正接管浏览器流量**或**本地 DNS 解析返回了错误缓存**。

## 三步快速修复

1. **检查客户端「系统代理」总开关与浏览器扩展**：在 Clash Verge Rev 中确认「系统代理」已开启，同时检查 Chrome/Edge 是否安装了 SwitchyOmega 等插件将其覆盖为“直接连接”。
2. **尝试开启 TUN 模式**：如果浏览器恢复但终端/桌面应用仍不通，开启客户端 TUN 虚拟网卡模式接管全局路由（详见 [规则/全局/TUN 模式区别](/tutorials/rules-global-tun)）。
3. **清理系统 DNS 缓存并核对分流日志**：执行 `ipconfig /flushdns`（Windows）后，在客户端「连接」日志查看目标域名是否正常命中 `PROXY`（详见 [DNS 异常排查](/troubleshooting/dns-and-split-issues)）。

<ArticleRelated :items="[
  { category: 'DNS排查', title: 'DNS 异常怎么排查？', href: '/troubleshooting/dns-and-split-issues' },
  { category: '模式教程', title: '规则模式、全局模式与 TUN 模式', href: '/tutorials/rules-global-tun' },
  { category: '超时排查', title: '节点超时如何处理？', href: '/troubleshooting/node-timeout' },
  { category: '客户端库', title: 'Windows Clash Verge Rev 教程', href: '/clients/windows-clash-verge-rev' }
]" />
