# animated-html-deck [![English](https://img.shields.io/badge/-English-555)](../README.md)

[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-compatible-2E8B57)](https://agentskills.io/)

`animated-html-deck` 是一个面向 AI Agent 的 HTML 幻灯片制作 Skill。它把文章、技术方案、提纲和已有演示稿变成简洁、有讲解型动画、能直接用浏览器播放的演示文稿。

它将克制的设计系统、1600 × 900 固定画布、三层动画、可复用的演示引擎以及截图 QA 结合在一起。适合技术分享、团队交流、产品演示和复杂系统的原理讲解，不用于生成 `.pptx` 文件。

## 为什么要用它？

演示稿好看，不代表它好讲。大量文字、风格不一致、为动而动的动画，以及一次性展示所有信息的流程图，都会让听众付出更多理解成本。

| 常见做法 | 容易出现的问题 | animated-html-deck 的处理方式 |
| --- | --- | --- |
| 先排版，后想内容 | 整套演示像一页页孤立的信息 | 先建立叙事骨架、每页观点和讲者备注，再做画面 |
| 把文档拆成列表和卡片 | 关系、流程和因果需要听众自己推理 | 直接画对比、流程、架构和状态变化，细节放备注 |
| 给所有元素添加入场动画 | 动画很多，却不知道在讲什么 | 用逐步点亮、移动令牌、SVG 脉冲和同步字幕展开实际过程 |
| 每次从零写网页 PPT | 重复开发翻页、适配和演示控制 | 复用内置引擎，只修改页面内容和样式 |
| 只检查静态画面 | 动画中间帧的裁切、溢出和错误高亮无法发现 | 自动检查布局，并冻结关键步骤截图逐页核对 |

## 核心设计

- **每页一个信息：** 先明确这一页要证明什么。按需使用 WHY → WHAT → HOW → NEXT 的叙事结构，让后续方案回扣开头的问题。
- **克制的视觉层级：** 白底、中性灰、一个蓝色强调色；橙、绿、红只用于问题、完成和故障等语义状态。
- **固定画布：** 按 1600 × 900 像素设计，由引擎整体缩放适配浏览器窗口。
- **动画用于讲解：** 入场建立阅读顺序，讲解循环展示状态变化，环境微动只提供必要的状态提示。
- **可复用的实现：** starter 将通用引擎与幻灯片内容分开，把 HTML、CSS 和 JavaScript 构建为一个 `index.html`；本地图片随目录一起交付。
- **截图 QA：** 检查安全区、溢出、裁切、重叠、画面平衡以及关键动画帧。

## 工作流程

```mermaid
flowchart LR
    A["材料与受众"] --> B["叙事骨架与每页观点"]
    B --> C["选择页面版式"]
    C --> D["构图与讲解动画"]
    D --> E["构建 HTML"]
    E --> F["布局检查与关键帧截图"]
    F -->|发现问题| D
    F -->|通过| G["浏览器演示或分享"]
```

### 三层动画

| 层次 | 实现方式 | 用途 |
| --- | --- | --- |
| 入场 | `data-a` 错峰出现、`data-split` 标题逐词入场 | 建立阅读顺序 |
| 讲解循环 | `data-cycle`、`data-cy`、`data-step` 同步高亮、状态、字幕和位置 | 逐步讲清流程、对比、架构 |
| 环境微动 | 仅当前页运行幅度很小的 CSS 动画 | 表达运行中、心跳等状态 |

完整实现方式、时序、移动令牌、SVG 脉冲、字幕及 FLIP 卡片移动等见[动画配方](../references/animation-recipes.md)。

## Install

安装 Skill：

```bash
npx skills add contrueCT/animated-html-deck
```

也可以全局安装到 Codex 和 Claude Code：

```bash
npx skills add contrueCT/animated-html-deck -g -a codex -a claude-code
```

或直接克隆仓库，将 [SKILL.md](../SKILL.md) 的路径交给 Agent。

## Use

直接提供材料并描述演示场景：

```text
用 $animated-html-deck 把这份技术设计文档做成一套团队分享的 HTML PPT。
架构页用讲解型动画演示一次请求的完整生命周期。
```

```text
用 $animated-html-deck 把现有 PPT 重做成浏览器演示稿。
内容与顺序不动，只优化视觉构图和讲解动画。
```

```text
用 $animated-html-deck 把这张流程图做成动图。
先展示正常路径，再展示失败分支和恢复过程，每步配同步字幕。
```

支持自动选择 Skill 的 Agent，也可以在匹配到网页 PPT、技术分享、概念动画等请求时直接加载它。

## 体验示例

starter 包含 6 页完整示例：封面概念动画、问题场景、逐行聚焦的对比矩阵、任务生命周期动图、截图讲解和结尾页。

克隆仓库后，用浏览器打开 [assets/starter/index.html](../assets/starter/index.html) 即可体验，无需安装额外的前端依赖。HTML 引用的本地图片需要和页面一起保留。

```bash
git clone https://github.com/contrueCT/animated-html-deck.git
cd animated-html-deck

# 制作新演示稿：先复制 starter，再修改页面内容。
cp -R assets/starter ./deck

# 修改 deck/src/slides.html、deck/src/slides.css，
# 并调整 deck/src/build.py 的 TITLE / BRAND / CHAPTERS。
python3 deck/src/build.py
```

用浏览器打开 `deck/index.html`。

| 快捷键 | 操作 |
| --- | --- |
| ← / → | 上一页 / 下一页 |
| G | 幻灯片总览 |
| N | 讲者备注 |
| F | 全屏 |

标记为可放大的图片可以点击查看大图。

## 质量检查

QA 脚本需要 Python 3 和本地 Chrome 或 Chromium。除自动检查溢出、裁切、顶层内容重叠之外，还能将讲解动画冻结在指定步骤，方便人工逐页检查。

```bash
python3 scripts/qa.py check deck
python3 scripts/qa.py shot deck --slides 1,4 --steps idle,0,2,5
```

详细检查项、报告含义与常见 CSS / iframe 问题见 [QA 与常见坑](../references/qa-and-pitfalls.md)。自动检查不能代替真实视觉验收。

## Compatibility

仓库遵循 [Agent Skills](https://agentskills.io/) 的通用布局，可用于 Codex、Claude Code 以及其他支持 Agent Skills 或本地指令包的 Agent。

starter 使用原生 HTML/CSS/JavaScript，构建脚本使用 Python 标准库，不需要 Node.js 构建链或前端框架。当前 Skill 指令和示例均以中文编写，输出为浏览器演示稿，不是可编辑的 PowerPoint 文件。

## Repository structure

```text
animated-html-deck/
├── SKILL.md
├── README.md
├── docs/
│   └── README.zh-CN.md
├── references/
│   ├── design-system.md
│   ├── animation-recipes.md
│   ├── slide-patterns.md
│   └── qa-and-pitfalls.md
├── scripts/
│   ├── check_overflow.js
│   └── qa.py
└── assets/
    └── starter/
        ├── index.html
        ├── assets/
        │   └── placeholder.png
        └── src/
            ├── build.py
            ├── slides.html
            ├── slides.css
            └── engine/
```
