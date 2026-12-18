---
title: DNS 查询失败、TCP 连接建立失败与 TLS 握手失败有什么区别？
description: 按网络协议栈顺序拆解 DNS 解析失败、TCP 建连阻断与 TLS 握手超时在代理客户端日志中的表现差异与精准修复方法。
---

# DNS 查询失败、TCP 连接建立失败与 TLS 握手失败有什么区别？

**直接回答**：一次完整的代理访问依次经过 **① 本地/远端 DNS 解析 → ② 客户端到入口服务器的 TCP 建连 → ③ 代理协议与目标站点的 TLS 加密握手**。如果日志提示 `NXDOMAIN` 或解析超时，属于 **DNS 查询失败**；如果提示 `connection refused` 或无响应，属于 **TCP 建连失败**；如果 TCP 已通但在加密协商阶段卡住或报证书/时间戳错误，则属于 **TLS 握手失败**。

## 一、三阶段故障特征与根因对照

| 连接阶段 | 典型客户端日志特征 | 最常见原因 | 对应处理动作 |
| :--- | :--- | :--- | :--- |
| 1. DNS 查询 | `lookup ...: i/o timeout` 或返回错误内网 IP | 本地运营商 DNS 污染、未开启 Fake-IP | 检查客户端 DNS 配置，参考 [DNS 异常排查](/troubleshooting/dns-and-split-issues) |
| 2. TCP 建连 | `dial tcp ...: i/o timeout` / `RST` | 节点 IP 被阻断、端口被防火墙拦截、本地断网 | 刷新订阅同步新入口，参考 [梯子连接不上五步排查](/troubleshooting/cannot-connect) |
| 3. TLS 握手 | `tls: handshake timeout` / `certificate` | 系统时间偏差超过 90 秒、协议伪装域名异常 | 同步系统时间、更新客户端内核，参考 [节点超时排查](/troubleshooting/node-timeout) |

## 二、为什么节点测试有延迟，网页却依然打不开？

在 Clash Verge Rev 等客户端中，默认“URL-Test”测速通常测试的是代理链路到测速目标的完整 HTTP 响应，但部分工具的 TCPing 仅测试第 2 阶段（TCP 端口是否开放）。如果 TCP 开放但 TLS 握手被干扰，或本地浏览器未走系统代理，就会出现“有延迟却打不开”的现象（详见 [节点显示正常却无法访问网络排查](/troubleshooting/nodes-ok-no-internet)）。

<ArticleRelated :items="[
  { category: '知识总览', title: '返回速度与线路知识库', href: '/knowledge/' },
  { category: '协议兼容', title: 'IPv4/IPv6 双栈、MTU 与 QUIC 影响', href: '/knowledge/ipv4-ipv6-mtu-quic' },
  { category: '线路架构', title: 'IEPL 专线原理与优势', href: '/knowledge/what-is-iepl' },
  { category: '主推档案', title: '边缘节点深度评测', href: '/brands/edgenova' }
]" />
