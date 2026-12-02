---
title: "说说闭包是什么，有哪些使用场景？"
description: "回答定义后，用计数器说明，再补充应用场景和内存注意点。"
pubDatetime: 2026-12-02T00:00:00Z
featured: false
draft: false
tags:
  - "面试题"
  - "JavaScript"
---

### 参考回答闭包可以理解为：函数和它创建时能够访问的词法环境的组合。即使外层函数已经执行结束，内层函数仍可能通过作用域链访问外层函数中的变量。

### 简单示例```js
function createCounter() {
  let count = 0;
  return () =&gt; ++count;
}
const next = createCounter();
next(); // 1
```

返回的函数继续引用 count，因此 count 不会因 createCounter 执行结束而立即释放。

### 常见场景与注意点- 封装私有状态、创建函数工厂。
- 回调函数需要保留创建时的上下文。
- 长生命周期闭包若持有大对象，可能延长内存占用；不再需要时应解除引用。
面试时可以补充：闭包不是某个特殊语法，而是词法作用域下函数访问外部变量的自然结果。
