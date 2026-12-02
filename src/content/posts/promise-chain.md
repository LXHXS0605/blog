---
title: "Promise 链：让异步步骤按顺序表达"
description: "理解 Promise 状态、then 返回值和错误如何沿链传递。"
pubDatetime: 2026-12-02T00:00:00Z
featured: false
draft: false
tags:
  - "技术栈文章分享"
  - "JavaScript"
---

Promise 表示一个异步操作最终完成或失败的结果。它有 pending、fulfilled、rejected 三种状态；状态一旦改变就不会再变回去。

### 链式调用的关键`then` 会返回一个新的 Promise。回调返回普通值时，新 Promise 用这个值兑现；回调返回 Promise 时，新 Promise 会等待它结束；回调抛错时，新 Promise 会变为 rejected。

```js
fetch('/api/profile')
  .then(response =&gt; response.json())
  .then(profile =&gt; render(profile))
  .catch(error =&gt; showError(error));
```

### 错误处理链中任一步抛出的错误都会沿链向后传递，直到遇到能够处理它的 `catch`。如果 catch 正常返回，后续 then 会继续执行；如果重新抛错，则继续作为失败传递。

实际写代码时，把同一流程的异步步骤串起来，并在合适位置集中处理错误，通常比层层嵌套回调更容易阅读。
