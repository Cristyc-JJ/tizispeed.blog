---
title: 梯子故障排查手册：连接不上、节点超时与 DNS 异常
description: 系统化排查梯子连接不上、节点超时、订阅更新失败、DNS 异常以及手机可连电脑不行等常见故障。
---

<ArticleListSimple
  heading="连接故障诊断手册"
  lead="按问题现象、可能原因与解决方法组织的故障排查矩阵，3 分钟定位常见断流问题。"
  :entries="[
    { tag: '节点超时', title: '梯子连接不上、节点超时与有节点却无法使用怎么办？', desc: '四步核查系统时间误差、套餐余量、代理开关冲突与订阅刷新。', href: '/troubleshooting/node-timeout' },
    { tag: '订阅失败', title: '订阅更新失败怎么办？常见报错与安全处理方式', desc: '解决 Connection Timeout、Invalid YAML 与 Token 失效问题。', href: '/troubleshooting/subscription-failed' },
    { tag: 'DNS 异常', title: 'DNS 异常怎么排查？为什么有些网站无法打开？', desc: '清理本地 DNS 缓存、启用 Fake-IP 与修正分流规则误判。', href: '/troubleshooting/dns-and-split-issues' },
    { tag: '跨端差异', title: '为什么手机可以连接电脑不行？跨端差异排查指南', desc: '排查电脑端时间偏差、浏览器插件覆盖与企业 VPN/安全软件冲突。', href: '/troubleshooting/mobile-ok-pc-fail' },
    { tag: '完全失联', title: '梯子连接不上怎么办？从本地网络到节点状态的五步排查', desc: '快速区分套餐余量、系统时间、热点对比与软件冲突。', href: '/troubleshooting/cannot-connect' },
    { tag: '晚高峰', title: '晚高峰速度下降如何分析？定位出口拥塞与节点负载', desc: '排查 20:00–23:00 掉速原因并切换备用入口与地区。', href: '/troubleshooting/evening-peak-slowdown' },
    { tag: '有延无网', title: '节点显示正常却无法访问网络怎么办？', desc: '修复系统代理未接管、浏览器插件覆盖与 DNS 缓存污染。', href: '/troubleshooting/nodes-ok-no-internet' },
    { tag: '宽带差异', title: '不同宽带连接体验差异如何排查？电信/联通/移动对照', desc: '交叉对比家庭宽带与 5G 热点，定位运营商路由绕行。', href: '/troubleshooting/isp-troubleshooting' },
    { tag: '体验诊断', title: '为什么部分网站打不开、视频能播图片不加载或上传下载不对等？', desc: '解决 CDN 裂图、BDP 单线程限速与微丢包导致的半通不通异常。', href: '/troubleshooting/partial-site-and-media-issues' }
  ]"
/>
