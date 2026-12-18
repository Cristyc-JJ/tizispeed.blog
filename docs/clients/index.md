---
title: 多端梯子客户端选择与配置教程库
description: 覆盖 Windows、macOS、iOS 与 Android 四大平台的梯子客户端选择建议、订阅导入教程与规则/TUN 模式详解。
---

<ArticleListSimple
  heading="多端客户端与分流配置教程"
  lead="按操作系统整理的步骤式技术文档，覆盖 Clash Verge Rev、Mihomo、Shadowrocket 与 Android sing-box 客户端。"
  :entries="[
    { tag: 'Windows', title: 'Windows 梯子客户端选择与 Clash Verge Rev 使用教程', desc: '从官方开源包获取、订阅导入、规则模式启用到 TUN 虚拟网卡开启完整步骤。', href: '/clients/windows-clash-verge-rev' },
    { tag: 'macOS', title: 'Mac 梯子客户端选择与 macOS 网络代理设置指南', desc: '区分 Apple Silicon 与 Intel 安装包，并讲解终端环境变量代理配置。', href: '/clients/macos-guide' },
    { tag: 'iOS / iPad', title: 'iPhone 梯子客户端选择与 Shadowrocket 配置教程', desc: '海外区 App Store 下载规范、Subscribe 导入与 Config 全局路由设置。', href: '/clients/ios-shadowrocket' },
    { tag: 'Android', title: '安卓梯子客户端选择与订阅导入教程', desc: 'Clash Meta for Android / sing-box 导入流程与后台防杀策略。', href: '/clients/android-guide' },
    { tag: '进阶配置', title: 'Clash Verge Rev 完整使用教程：内核切换与 TUN 模式', desc: '系统代理与 TUN 虚拟网卡模式切换、规则分组与自动更新设置。', href: '/clients/clash-verge-rev-guide' },
    { tag: 'Windows订阅', title: 'Windows 订阅导入和更新教程', desc: '手动复制导入订阅与通过代理更新订阅的完整操作步骤。', href: '/clients/windows-subscription' },
    { tag: 'Mac选型', title: 'Mac 梯子客户端选择指南：Apple Silicon 与 Intel 对比', desc: '对比 Clash Verge Rev、Mihomo Party 与 Stash 的芯片支持。', href: '/clients/mac-client-selection' },
    { tag: 'iOS答疑', title: 'iOS 订阅配置与常见问题：Shadowrocket 更新与分流', desc: '解决小火箭节点空白、更新超时与全局路由误选问题。', href: '/clients/ios-subscription-faq' },
    { tag: '模式原理', title: '规则模式、全局模式和 TUN 模式有什么区别？', desc: '弄清分流策略与系统接管层级的区别，避免国内流量绕路浪费配额。', href: '/tutorials/rules-global-tun' },
    { tag: '路由办公', title: '家庭路由器代理部署与企业办公网络受限应对指南', desc: '对比旁路由与主路由方案，解决办公网端口拦截与切网断流。', href: '/tutorials/home-router-and-office-network' }
  ]"
/>
