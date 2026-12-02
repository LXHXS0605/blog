window.blogPosts = [
  {
    "id": "flex-layout",
    "category": "技术栈文章分享",
    "topic": "HTML & CSS",
    "title": "Flex 布局：从概念到常用写法",
    "summary": "用主轴、交叉轴和常见属性快速搭出稳定的页面布局。",
    "minutes": 5,
    "body": "<p>Flex 是一维布局方案，适合处理一行或一列中的排列、对齐和空间分配。给容器设置 <code>display: flex</code> 后，子元素会成为 flex 项目。</p><h3>先记住两个方向</h3><p><code>flex-direction</code> 决定主轴方向，默认是 <code>row</code>（从左到右）；<code>column</code> 则让项目从上到下排列。主轴上的对齐使用 <code>justify-content</code>，交叉轴对齐使用 <code>align-items</code>。</p><pre>.container { display: flex; justify-content: space-between; align-items: center; gap: 16px; }</pre><h3>常见属性</h3><ul><li><code>justify-content</code>：控制主轴分布，如 center、space-between。</li><li><code>align-items</code>：控制单行项目在交叉轴的对齐。</li><li><code>flex-wrap: wrap</code>：空间不足时允许换行。</li><li><code>flex: 1</code>：让项目参与分配剩余空间。</li></ul><p>做导航栏、按钮组、卡片横排时可以优先考虑 Flex。遇到二维行列同时控制的布局，再考虑 CSS Grid。</p>"
  },
  {
    "id": "promise-chain",
    "category": "技术栈文章分享",
    "topic": "JavaScript",
    "title": "Promise 链：让异步步骤按顺序表达",
    "summary": "理解 Promise 状态、then 返回值和错误如何沿链传递。",
    "minutes": 6,
    "body": "<p>Promise 表示一个异步操作最终完成或失败的结果。它有 pending、fulfilled、rejected 三种状态；状态一旦改变就不会再变回去。</p><h3>链式调用的关键</h3><p><code>then</code> 会返回一个新的 Promise。回调返回普通值时，新 Promise 用这个值兑现；回调返回 Promise 时，新 Promise 会等待它结束；回调抛错时，新 Promise 会变为 rejected。</p><pre>fetch('/api/profile')\n  .then(response =&gt; response.json())\n  .then(profile =&gt; render(profile))\n  .catch(error =&gt; showError(error));</pre><h3>错误处理</h3><p>链中任一步抛出的错误都会沿链向后传递，直到遇到能够处理它的 <code>catch</code>。如果 catch 正常返回，后续 then 会继续执行；如果重新抛错，则继续作为失败传递。</p><p>实际写代码时，把同一流程的异步步骤串起来，并在合适位置集中处理错误，通常比层层嵌套回调更容易阅读。</p>"
  },
  {
    "id": "vue-reactivity",
    "category": "技术栈文章分享",
    "topic": "Vue",
    "title": "Vue 3 的 ref 与 reactive 怎么选",
    "summary": "对比两种响应式状态写法，整理选择依据和常见注意点。",
    "minutes": 5,
    "body": "<p>Vue 3 Composition API 用响应式状态组织组件逻辑。最常见的两个入口是 <code>ref</code> 和 <code>reactive</code>。</p><h3>ref：适合单值，也能包对象</h3><pre>const count = ref(0)\ncount.value++</pre><p>在 JavaScript 中通过 <code>.value</code> 读写 ref；在模板中会自动解包。ref 可以保存数字、字符串、对象等值。</p><h3>reactive：适合对象状态</h3><pre>const form = reactive({ name: '', done: false })\nform.done = true</pre><p>reactive 返回对象的响应式代理，访问属性时不需要 <code>.value</code>。解构 reactive 对象可能丢失响应式连接，常见做法是继续通过对象访问，或使用 <code>toRefs</code>。</p><p>简单规则：独立状态优先 ref；需要整体表达的一组对象状态可以用 reactive。团队里保持一致的风格，往往比纠结唯一正确答案更实用。</p>"
  },
  {
    "id": "closure-interview",
    "category": "面试题",
    "topic": "JavaScript",
    "title": "说说闭包是什么，有哪些使用场景？",
    "summary": "回答定义后，用计数器说明，再补充应用场景和内存注意点。",
    "minutes": 5,
    "body": "<h3>参考回答</h3><p>闭包可以理解为：函数和它创建时能够访问的词法环境的组合。即使外层函数已经执行结束，内层函数仍可能通过作用域链访问外层函数中的变量。</p><h3>简单示例</h3><pre>function createCounter() {\n  let count = 0;\n  return () =&gt; ++count;\n}\nconst next = createCounter();\nnext(); // 1</pre><p>返回的函数继续引用 count，因此 count 不会因 createCounter 执行结束而立即释放。</p><h3>常见场景与注意点</h3><ul><li>封装私有状态、创建函数工厂。</li><li>回调函数需要保留创建时的上下文。</li><li>长生命周期闭包若持有大对象，可能延长内存占用；不再需要时应解除引用。</li></ul><p>面试时可以补充：闭包不是某个特殊语法，而是词法作用域下函数访问外部变量的自然结果。</p>"
  },
  {
    "id": "url-to-render",
    "category": "面试题",
    "topic": "浏览器",
    "title": "浏览器输入 URL 后发生了什么？",
    "summary": "从 DNS、连接、HTTP 请求一路讲到 DOM、布局和绘制。",
    "minutes": 6,
    "body": "<p>可以按从网络到页面渲染的顺序回答，不需要一开始就陷入每个协议细节。</p><h3>主要步骤</h3><ol><li>浏览器解析 URL，检查缓存和安全策略。</li><li>通过 DNS 查询域名对应的 IP 地址。</li><li>建立连接：HTTPS 通常先进行 TCP 连接和 TLS 握手；HTTP/3 则使用 QUIC。</li><li>浏览器发送 HTTP 请求，服务器返回状态码、响应头和响应体。</li><li>浏览器解析 HTML 构建 DOM，解析 CSS 构建 CSSOM，组合生成渲染树。</li><li>布局计算元素位置和尺寸，随后绘制并合成页面。</li></ol><h3>回答加分点</h3><p>脚本加载可能影响解析：普通同步 script 会暂停 HTML 解析；defer 脚本在文档解析后按顺序执行；async 下载完成后尽快执行，不保证顺序。实际过程会受缓存、连接复用、Service Worker 等影响。</p>"
  },
  {
    "id": "event-delegation",
    "category": "面试题",
    "topic": "JavaScript",
    "title": "什么是事件委托，为什么有用？",
    "summary": "利用事件冒泡统一处理列表交互，也能覆盖后续添加的元素。",
    "minutes": 4,
    "body": "<p>事件委托是把子元素的事件监听注册在共同的祖先元素上，利用事件冒泡，在祖先的监听器中判断事件实际来自哪个子元素。</p><pre>list.addEventListener('click', event =&gt; {\n  const item = event.target.closest('[data-id]');\n  if (!item || !list.contains(item)) return;\n  selectItem(item.dataset.id);\n});</pre><h3>优点</h3><ul><li>减少大量重复监听器。</li><li>后来动态插入的子元素也能被处理。</li><li>统一管理同一组子项的交互。</li></ul><p>需要注意目标判断和边界范围。复杂组件里不要把所有点击都委托到 document，避免逻辑耦合和意外触发。</p>"
  },
  {
    "id": "learning-roadmap",
    "category": "我的学习笔记",
    "topic": "学习计划",
    "title": "我的前端学习路线：当前阶段与下一步",
    "summary": "用清单记录学习进度、实践任务和接下来要补齐的知识。",
    "minutes": 4,
    "body": "<p>这个栏目用来记录自己的学习进度、阶段总结、练习过程和未解决的问题。建议每篇笔记都写下日期、学了什么、动手做了什么、还有哪些疑问。</p><h3>当前的学习清单</h3><ul><li>HTML：语义化标签、表单和可访问性基础。</li><li>CSS：盒模型、Flex、Grid、响应式布局。</li><li>JavaScript：作用域、异步、DOM、模块化。</li><li>框架：选择一个主线深入，用小项目巩固组件和状态管理。</li><li>工程化：Git、包管理、构建与部署。</li></ul><h3>每周复盘模板</h3><p>本周完成了什么？遇到的一个问题和解决过程是什么？哪些知识还讲不清楚？下周准备做哪个小功能验证理解？把过程写具体，笔记就会成为自己的知识，而不只是收藏夹。</p>"
  },
  {
    "id": "css-debug-notes",
    "category": "我的学习笔记",
    "topic": "调试记录",
    "title": "踩坑记录：为什么修改了 CSS 却看不到变化",
    "summary": "整理选择器、优先级、加载路径和缓存的快速排查清单。",
    "minutes": 4,
    "body": "<p>页面样式没有变化时，先按从容易到深入的顺序排查，避免一上来就重写样式。</p><h3>我的排查步骤</h3><ol><li>确认改的是当前页面真正加载的文件，检查路径和构建入口。</li><li>打开开发者工具，看元素是否命中预期选择器。</li><li>检查 computed 样式，找出是否被更高优先级规则覆盖。</li><li>确认类名拼写和组件状态，必要时临时加明显的 outline 验证。</li><li>最后检查缓存、热更新报错和 CSS 语法错误。</li></ol><p>记录这类小问题很有价值：写下当时的现象、最后定位原因、以后怎么更快发现。随着项目实践增加，可以把自己的排查手册继续补充在这里。</p>"
  }
];
