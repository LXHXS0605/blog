---
title: "Vue 3 的 ref 与 reactive 怎么选"
description: "对比两种响应式状态写法，整理选择依据和常见注意点。"
pubDatetime: 2026-12-02T00:00:00Z
featured: false
draft: false
tags:
  - "技术栈文章分享"
  - "Vue"
---

Vue 3 Composition API 用响应式状态组织组件逻辑。最常见的两个入口是 `ref` 和 `reactive`。

### ref：适合单值，也能包对象```js
const count = ref(0)
count.value++
```

在 JavaScript 中通过 `.value` 读写 ref；在模板中会自动解包。ref 可以保存数字、字符串、对象等值。

### reactive：适合对象状态```js
const form = reactive({ name: '', done: false })
form.done = true
```

reactive 返回对象的响应式代理，访问属性时不需要 `.value`。解构 reactive 对象可能丢失响应式连接，常见做法是继续通过对象访问，或使用 `toRefs`。

简单规则：独立状态优先 ref；需要整体表达的一组对象状态可以用 reactive。团队里保持一致的风格，往往比纠结唯一正确答案更实用。
