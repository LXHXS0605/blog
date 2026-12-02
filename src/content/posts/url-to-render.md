---
title: "浏览器输入 URL 后发生了什么？"
description: "从 DNS、连接、HTTP 请求一路讲到 DOM、布局和绘制。"
pubDatetime: 2026-12-02T00:00:00Z
featured: false
draft: false
tags:
  - "面试题"
  - "浏览器"
---

可以按从网络到页面渲染的顺序回答，不需要一开始就陷入每个协议细节。

### 主要步骤- 浏览器解析 URL，检查缓存和安全策略。
- 通过 DNS 查询域名对应的 IP 地址。
- 建立连接：HTTPS 通常先进行 TCP 连接和 TLS 握手；HTTP/3 则使用 QUIC。
- 浏览器发送 HTTP 请求，服务器返回状态码、响应头和响应体。
- 浏览器解析 HTML 构建 DOM，解析 CSS 构建 CSSOM，组合生成渲染树。
- 布局计算元素位置和尺寸，随后绘制并合成页面。
### 回答加分点脚本加载可能影响解析：普通同步 script 会暂停 HTML 解析；defer 脚本在文档解析后按顺序执行；async 下载完成后尽快执行，不保证顺序。实际过程会受缓存、连接复用、Service Worker 等影响。
