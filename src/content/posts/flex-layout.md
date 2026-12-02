---
title: "Flex 布局：从概念到常用写法"
description: "用主轴、交叉轴和常见属性快速搭出稳定的页面布局。"
pubDatetime: 2026-12-02T00:00:00Z
featured: true
draft: false
tags:
  - "技术栈文章分享"
  - "HTML & CSS"
---

Flex 是一维布局方案，适合处理一行或一列中的排列、对齐和空间分配。给容器设置 `display: flex` 后，子元素会成为 flex 项目。

### 先记住两个方向`flex-direction` 决定主轴方向，默认是 `row`（从左到右）；`column` 则让项目从上到下排列。主轴上的对齐使用 `justify-content`，交叉轴对齐使用 `align-items`。

```js
.container { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
```

### 常见属性- `justify-content`：控制主轴分布，如 center、space-between。
- `align-items`：控制单行项目在交叉轴的对齐。
- `flex-wrap: wrap`：空间不足时允许换行。
- `flex: 1`：让项目参与分配剩余空间。
做导航栏、按钮组、卡片横排时可以优先考虑 Flex。遇到二维行列同时控制的布局，再考虑 CSS Grid。
