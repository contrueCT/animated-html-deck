# 设计系统

所有变量定义在 `assets/starter/src/engine/base.css` 的 `:root`。新页面只引用变量，不写新颜色。

## 颜色

| 变量 | 值 | 用途 |
|---|---|---|
| `--bg` | `#ffffff` | 画布 |
| `--surface` / `--surface-2` | `#f5f6f8` / `#eef0f3` | 次级底色：表格单元、字幕条、窗口栏、`code` |
| `--line` / `--line-2` | `#e5e7eb` / `#d4d8de` | 分割线 / 卡片描边（卡片一律 1px `--line-2`） |
| `--ink` / `--ink-2` / `--ink-3` | `#14171c` / `#4b5260` / `#8b929e` | 标题 / 正文 / 辅助说明与标签 |
| `--accent` + `--accent-soft` | `#2457d6` / `#eef3fd` | 唯一强调色：当前项、关键词、方案列 |
| `--orange` + `-soft` | `#d9480f` / `#fff3eb` | 问题、痛点、WHY 章节（在 section 上加 `.warm`，kicker 和 `<em>` 自动变橙） |
| `--green` + `-soft` | `#2b8a3e` / `#ebf6ee` | 完成、通过、人的确认动作 |
| 红（直接写） | `#e03131` / `#fff5f5` | 故障、失败，仅在动画的异常帧出现 |

彩色投影统一写法（负扩散，让光晕只在下方）：
`box-shadow: 0 16px 30px -20px rgba(36, 87, 214, 0.6);`（绿：`rgba(43,138,62,.6)`，橙：`rgba(217,72,15,.55)`）

## 字体与字号

- `--sans` 系统中文栈；`--display`（SF Pro Display 优先）用于封面大标题、大数字；`--mono` 用于 kicker、标签、ID、URL、版本号。
- 字号阶梯（1600×900 投屏下的可读下限是 13px）：

| 角色 | 规格 |
|---|---|
| 封面标题 | 96px / 800 / 行高 1.1 / 字距 -0.03em，两行 `span.ln` |
| 封面副标题 | 32px / 600 / `--ink-2` |
| 页标题 `.title` | 46px / 700 / 字距 -0.015em（`.title.lg` 52px） |
| 卡片标题 | 18–22px / 700–800 |
| 正文 | 15–19px / 行高 1.5–1.6 / `--ink-2` |
| kicker | 14px mono 600，前置 18×2px 短横线；`<b>` 章节名加粗加字距 |
| 标签 `.lbl` | 13px mono 600 / 字距 0.04em / `--ink-3` |
| 卡片内小字 | ≥13px；更小会在投屏上糊掉 |

## 版面

- 画布 1600×900；`.slide` 内边距 `72px 88px 100px`；底部 72px 为章节栏 `.deckbar`。
- 标准结构：kicker（y≈72）→ 标题（y≈100–160）→ 内容区（y≈190–828）。
- 内容不足以填满时用 `.slide.vc` + `<div class="body">`，让内容在标题下方垂直居中，避免"上重下空"。
- 常用网格：左文右图 `grid-template-columns: 600px 1fr; gap: 72px`；主图 + 右侧说明 `1fr 420–440px; gap: 44–48px`；等分卡片 `repeat(N, 1fr); gap: 22–28px`。
- 圆角：卡片 12–16px，标签 4–6px，胶囊 14–18px，头像圆形 / Agent 头像 7–11px 圆角方块。

## 组件（starter 已内置）

- `.kicker` / `.title` + `<em>`：每页页眉。
- `.win` 浏览器窗口框：`.win-bar`（三个灰点 `.dots` + 居中 `.url` + 右侧 `.zoom-hint`/`.demo-tag`）+ 内容。真实截图放 `.shot.zoomable[data-src]`；`.win.fit` 让图片按原比例高度显示。
- `.zoomable[data-src]`：点击进入灯箱；同页多图加相同 `data-gallery="g1"` 可左右切换。
- `.av` 头像：人 = 圆形字母（`.b/.c/.d` 换色）；Agent = `.av.bot` 蓝色圆角方块 + `data-i="cpu"` 图标。`.avs` 叠放。
- `.ico[data-i="name"]`：内置线性图标（user, users, cpu, git, msg, checklist, term, layout, list, alert, refresh, folder, tree, arrow, bell, clock, zap, file, send, tool, book, db, compass, edit, link, copy, shield, eye, layers, external, image, package, globe…），见 `engine/deck.js` 的 `ICONS`，需要新图标按 24×24 线性风格补进去。
- `.lbl`、`.demo-tag`（灰底小标）、`.go`（描边按钮链接）、`code`、`.nw`（不换行）。

## 风格变体

默认是白底编辑风。若用户要深色：只改 `:root` 变量（`--bg:#0f1115; --surface:#171a21; --line:#262a33; --ink:#e8eaee; …`），并把彩色投影透明度调低、描边亮度调高；不要另写一套组件。
