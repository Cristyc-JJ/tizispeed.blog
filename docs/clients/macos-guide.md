---
title: Mac 梯子客户端选择与 macOS 网络代理设置指南
description: macOS (Apple Silicon / Intel) 客户端选择、订阅更新教程、系统网络代理配置与终端代理环境变量说明。
---

# Mac 梯子客户端选择与 macOS 网络代理设置指南

**核心推荐**：在 macOS（包括 M 系列 Apple Silicon 与 Intel 机型）上，主流开源桌面客户端同样为 **Clash Verge Rev** 与 **Mihomo Party**（下载时注意区分 `aarch64` / Apple Silicon 与 `x64` / Intel 安装包）。

## 一、macOS 订阅导入与更新步骤

1. 安装并启动客户端，从服务商面板复制 Clash 订阅链接。
2. 在「订阅」页面粘贴并导入配置，激活该配置文件。
3. **订阅更新**：在配置卡片右键或点击刷新图标，即可同步最新节点列表与剩余流量；若机场更换了落地节点，定期手动或开启自动更新（如每 24 小时）能避免节点失效。
4. 开启「系统代理」后，Safari、Chrome 等浏览器会自动读取 macOS 系统网络设置中的 HTTP/SOCKS5 代理端口。

## 二、macOS 终端与开发工具怎么走代理？

如果你在 macOS Terminal 或 iTerm2 中执行 `git`、`curl` 或包管理器拉取，系统代理通常不会自动接管终端流量，可通过以下两种方式解决：
- **方式 A（推荐）**：在客户端开启 **TUN 模式**，在虚拟网卡层接管全部 TCP/UDP 流量。
- **方式 B**：在客户端复制“终端代理环境变量命令”（通常为 `export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897`），粘贴到当前终端会话中临时生效。
