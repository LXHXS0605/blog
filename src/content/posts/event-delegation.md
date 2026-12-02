---
title: "什么是事件委托，为什么有用？"
description: "利用事件冒泡统一处理列表交互，也能覆盖后续添加的元素。"
pubDatetime: 2026-12-02T00:00:00Z
featured: false
draft: false
tags:
  - "面试题"
  - "JavaScript"
---

事件委托是把子元素的事件监听注册在共同的祖先元素上，利用事件冒泡，在祖先的监听器中判断事件实际来自哪个子元素。

```js
list.addEventListener('click', event =&gt; {
  const item = event.target.closest('[data-id]');
  if (!item || !list.contains(item)) return;
  selectItem(item.dataset.id);
});
```

### 优点- 减少大量重复监听器。
- 后来动态插入的子元素也能被处理。
- 统一管理同一组子项的交互。
需要注意目标判断和边界范围。复杂组件里不要把所有点击都委托到 document，避免逻辑耦合和意外触发。
