# 动画配方

原则：**动画 = 讲解顺序**。先想清楚"讲这页时手指会依次指向哪里"，再把这个顺序做成循环。每个动作只表达一件事：谁在动、信息流向哪里、状态变成什么。

## 1. 入场错峰（每页都有）

```html
<div class="kicker" data-a style="--d:0">…</div>
<h2 class="title" data-a style="--d:1">…</h2>
<div class="card" data-a style="--d:2">…</div>
```

base.css 已实现：`.slide.active [data-a]` 播放 `rise`（0.6s，上浮 12px），延迟 `--d × 70ms + 80ms`。规则：
- 按阅读顺序递增 `--d`，一页一般 0–7；只给**顶层块**加 `data-a`，不要层层嵌套。
- 动图容器自己也是 `data-a`，它的循环会在入场后 900ms 才开始，两者不冲突。

## 2. 逐词标题（封面、结尾）

```html
<h1 class="s1-title" data-split><span class="ln">当 <em>Agent</em></span><span class="ln">成为团队成员</span></h1>
```
`extras.js` 把文字拆成 `.sw-w`，每词 38ms 错峰，从 `blur(6px)` + 下移淡入。只用于 1–2 处大标题，用多了显得廉价。

## 3. 讲解循环 `data-cycle`（核心）

```html
<div class="flow" data-cycle="1700" data-rest="1">
  <div class="node" data-cy="0">…</div>
  <div class="node" data-cy="1 3">…</div>   <!-- 第 1、3 步都亮 -->
  <div class="node" data-cy="2">…</div>
</div>
```
- 引擎在第 N 步：`data-cy` 含 N 的元素加 `.cur`；所有步都已过去的加 `.done`；容器写 `data-step="N"`。
- 总步数 = 最大步号 + 1 + `data-rest`。rest 步里没有 `.cur`，所有元素都 `.done`，用来展示"全部完成"的终态。
- 离开页面时清空状态；回到页面从第 0 步重放。

**聚焦写法（全篇统一）**：
```css
.node { transition: border-color .4s, box-shadow .4s, transform .4s, opacity .4s; }
.flow[data-step] .node:not(.cur) { opacity: .45; }          /* 可选：非当前项变淡 */
.node.cur { border-color: var(--accent); transform: translateY(-4px);
            box-shadow: 0 16px 30px -20px rgba(36,87,214,.6); }
.node.done { border-color: rgba(36,87,214,.35); }            /* 可选：走过的路留痕 */
.flow[data-step="4"] .node { opacity: 1; }                   /* rest 帧全部恢复 */
```
未开始（无 `data-step`）时要保证画面完整好看——静态截图、总览缩略图看到的都是这个状态。

## 4. SVG 连线 + 流动脉冲

节点用 HTML 绝对定位，连线用同坐标的 SVG 垫在下面：
```html
<div class="diag" style="position:relative;width:660px;height:290px" data-cycle="1500">
  <svg width="660" height="290" viewBox="0 0 660 290" style="position:absolute;inset:0;overflow:visible">
    <defs><marker id="arrX" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
      <path d="M0 0 L10 5 L0 10 z" fill="#9aa1ad"/></marker></defs>
    <g class="wl" fill="none" stroke="#c4c9d1" stroke-width="1.5" marker-end="url(#arrX)">
      <path data-cy="1" d="M 130 65 C 160 65, 160 100, 188 100"/>     <!-- 底线：当前步变蓝加粗 -->
    </g>
    <g class="wp">
      <path data-cy="1" pathLength="100" d="M 130 65 C 160 65, 160 100, 188 100"/>  <!-- 同一路径的脉冲层 -->
    </g>
  </svg>
  <div class="lnd" data-cy="0" style="left:0;top:40px;width:130px">来源</div>
  …
</div>
```
CSS（starter 已有）：
```css
.wl path.cur { stroke: var(--accent); stroke-width: 2; }
.wp path { fill:none; stroke:var(--accent); stroke-width:4; stroke-linecap:round;
           stroke-dasharray: 10 190; stroke-dashoffset: 10; opacity: 0; }
.wp path.cur { animation: pulse 1.8s linear infinite; }
@keyframes pulse { 0% {stroke-dashoffset:10;opacity:1} 70% {stroke-dashoffset:-100;opacity:1} 71%,100% {stroke-dashoffset:-100;opacity:0} }
```
- `pathLength="100"` 让任意长度的路径都用同一套 dash 数值，一个"光点"从起点跑到终点。
- 曲线用三次贝塞尔 `M x1 y1 C mx y1, mx y2, x2 y2`（水平出、水平入），比折线柔和。
- 反向流（回传结果）就写一条起终点反过来的路径，加 `.up` 之类的类区分颜色。
- 连线端点对准节点边缘中点；节点宽高写死，坐标才可算。
- 静态的"虚线流动"：`stroke-dasharray: 4 5` + `@keyframes dash { to { stroke-dashoffset: -18 } }`，只在 `.slide.active` 下跑。

## 5. 移动令牌（一个点沿流程走）

```html
<i class="tok"></i>
```
```css
.tok { position:absolute; z-index:2; left:var(--tx,65px); top:var(--ty,40px);
       width:18px; height:18px; margin:-9px 0 0 -9px; border-radius:50%; opacity:0;
       background:var(--accent); box-shadow:0 0 0 5px rgba(36,87,214,.18);
       transition: left .6s cubic-bezier(.6,0,.3,1), top .6s cubic-bezier(.6,0,.3,1), background .3s, opacity .3s; }
.lc[data-step] .tok { opacity: 1; }
.lc[data-step="1"] .tok { --tx: 260px; --ty: 75px; }     /* 每一步写一个位置 */
.lc[data-step="4"] .tok { background: var(--green); }    /* 颜色表达状态：成功绿 / 故障红 / 恢复橙 / 另一类任务紫 */
.lc[data-step="0"] .tok { transition: opacity .3s; }     /* 回到起点时瞬移，不要倒着飞回去 */
```
令牌 + 节点高亮 + 连线脉冲三者同步，观众就能"跟着一个东西看完整个流程"。

## 6. 字幕条（给动画配解说）

```html
<div class="lc-cap">
  <span data-cy="0">① 任务登记</span>
  <span data-cy="8" class="warn">服务中断：心跳停止</span>
</div>
```
```css
.lc-cap { position:absolute; left:0; right:0; top:298px; height:36px; }
.lc-cap span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
               border-radius:8px; font-size:15px; font-weight:700; color:var(--accent);
               background:var(--accent-soft); opacity:0; transition:opacity .3s; }
.lc-cap span.cur, .lc:not([data-step]) .lc-cap span:first-child { opacity: 1; }
```
所有字幕叠放在同一位置，只显示当前步；无步状态时显示第一条。字幕一句话、≤ 18 字。封面的"聊天气泡"（`.tm-feed`）是同一个模式。

## 7. 状态胶囊切换（同一位置换文字）

```css
.stts { display: inline-grid; }
.stts .stt { grid-area: 1 / 1; opacity: 0; transform: translateY(6px); transition: opacity .35s, transform .35s; white-space: nowrap; }
.stts .stt.dflt { opacity: 1; transform: none; }                /* 无步状态时的默认显示 */
[data-step] .stts .stt.dflt:not(.cur) { opacity: 0; }
[data-step] .stts .stt.cur { opacity: 1; transform: none; }
```
`grid-area: 1/1` 叠放，容器宽度自动取最长那项，不会跳动。卡片内"在线 / 执行中"的切换同理（`.idle` / `.busy` 两个 `em`，`.cur` 时切换显示）。

## 8. 进度条 / 时间线随步推进

```css
.rail::after { width: 0; transition: width .8s ease; }
.tl[data-step="1"] .rail::after { width: 25%; }
.tl[data-step="2"] .rail::after { width: 50%; }
```
时间点圆点：`.cur` 加外环 `box-shadow: 0 0 0 5px rgba(accent,.18)`，未到达的空心灰。

## 9. 加入 / 新出现

```css
.vt.join:not(.cur):not(.done) { opacity:.5; border-style:dashed; background:transparent; box-shadow:none; }  /* 占位 */
.vt.join.cur { animation: join .7s cubic-bezier(.2,.8,.2,1.2) both; }   /* 轻微回弹 */
@keyframes join { from { opacity:0; transform:translateX(-24px) scale(.85) } to { opacity:1; transform:translateY(-4px) } }
```
配一个绿色"新成员 / 新 Issue"小徽标淡入。

## 10. 环境微动（点到为止）

- 状态点呼吸：`@keyframes blink { 50% { opacity: .2 } }`，1–1.4s。
- 提醒圆环：`@keyframes ring { 0% {box-shadow:0 0 0 0 rgba(c,.45)} 70%,100% {box-shadow:0 0 0 9px rgba(c,0)} }`。
- 心跳线：`polyline` + `stroke-dasharray: 74` + `stroke-dashoffset` 从 74 到 -74 循环；故障帧换红色并停止。
- 漂浮：`@keyframes bob { 50% { translate: 0 -6px } }` 3s+，用不同 `animation-delay` 错开。
一律写成 `.slide.active .x { animation: … }`，不在后台页面空跑。

## 11. 看板卡片移动（FLIP）

需要"卡片从一列移到另一列"的真实感时：记录所有卡片移动前的 `getBoundingClientRect()` → DOM 里把卡片 append 到新列 → 计算位移（**除以画布缩放比** `deck.getBoundingClientRect().width / deck.offsetWidth`）→ 先 `transform: translate(dx,dy)` 无过渡，再在双 `requestAnimationFrame` 里过渡回 0。脚本式演示（一组 `steps = [() => …]` 按 1.9s 依次执行，播完停 2.6s 后复位重播）同样要监听 `.slide` 的 `class` 变化来启动/复位。

## 节奏表

| 场景 | 每步时长 |
|---|---|
| 3–5 个元素依次点亮 | 1500–1800ms |
| 10+ 步的流程动图 | 1300ms |
| 每步有一句较长字幕 / 气泡 | 1800–2200ms |
| 末尾停留 | `data-rest="1"`（复杂图 2） |

## 反模式

- 多个循环在同一页同时抢注意力（一页最多一个主循环；辅助循环要更慢、更淡）。
- 动画改变布局尺寸导致周围元素跳动（只动 `transform / opacity / color / box-shadow`）。
- 弹跳、旋转、3D 翻转、大位移入场。
- 动画里出现第一次见到的信息但字幕不解释。
