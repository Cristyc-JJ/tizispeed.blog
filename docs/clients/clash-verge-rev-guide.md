---
title: Clash Verge Rev 完整使用教程：内核切换、TUN 模式与分流规则
description: Clash Verge Rev 进阶与完整配置指南：覆盖 Mihomo 内核更新、系统代理与 TUN 虚拟网卡模式切换、规则分组与延迟测速。
---

# Clash Verge Rev 完整使用教程：内核切换、TUN 模式与分流规则

**直接回答**：**Clash Verge Rev** 是基于 Tauri 与 Mihomo（原 Clash.Meta）内核的现代跨平台桌面客户端，原生支持 `VLESS`、`Hysteria2`、`Trojan`、`Shadowsocks` 与 `VMess` 等主流协议，适合搭配本站收录的全部 12 家品牌订阅使用。

## 一、核心功能区配置要点

1. **订阅（Profiles）管理**：支持粘贴标准 Clash 订阅 URL 导入，建议在配置卡片设置中开启每 24 小时自动更新（`Update Interval: 1440`），确保及时同步新上线节点。
2. **代理（Proxies）策略组**：保持顶部的全局路由为 **规则（Rule）**；在 `自动选择` 或地区分组中可点击测速图标观察连通延迟，但切勿仅凭 1 次静态测速结果判断晚高峰真实带宽。
3. **系统代理 vs TUN 模式**：
   - 日常网页浏览只需开启「系统代理（System Proxy）」；
   - 需要让终端 `git`、`npm`、`curl` 或不走系统代理的桌面软件生效时，进入「设置」开启 **服务模式（Service Mode）** 后再打开 **TUN 模式**。

## 二、常见设置误区

- 不要同时在电脑上运行另一个 VPN 软件与 TUN 模式，否则会导致路由表冲突断网。
- 更多 Windows 入门安装细节见 [Windows 梯子客户端选择与基础教程](/clients/windows-clash-verge-rev)，若遇到更新报错见 [订阅更新失败处理](/troubleshooting/subscription-failed)。

<ArticleRelated :items="[
  { category: 'Windows入门', title: 'Windows 梯子客户端选择与使用教程', href: '/clients/windows-clash-verge-rev' },
  { category: '订阅导入', title: 'Windows 订阅导入和更新教程', href: '/clients/windows-subscription' },
  { category: '模式区别', title: '规则模式、全局模式与 TUN 模式区别', href: '/tutorials/rules-global-tun' },
  { category: '品牌推荐', title: '光年梯（支持 VLESS/Hysteria2）评测', href: '/brands/guangnianti' }
]" />
