# animated-html-deck [![中文](https://img.shields.io/badge/-%E4%B8%AD%E6%96%87-555)](docs/README.zh-CN.md)

[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-compatible-2E8B57)](https://agentskills.io/)

`animated-html-deck` is a presentation skill for AI agents. It turns outlines, technical documents, and existing slide content into clean, animated HTML presentations that can be opened in a browser.

The skill combines a restrained visual system, a fixed 1600 × 900 canvas, three layers of purposeful motion, a reusable presentation engine, and screenshot-based QA. It is designed for technical talks, team sharing, product walkthroughs, and explaining how systems work—not for generating PowerPoint (`.pptx`) files.

## Why use it?

A slide deck can look polished while still being difficult to present. Dense text, inconsistent styling, decorative animations, and diagrams that show every detail at once make audiences work harder than necessary.

| Common approach | What goes wrong | How animated-html-deck handles it |
| --- | --- | --- |
| Start from slide layouts rather than the argument | Slides become a collection of loosely related information | Establish the narrative, the point of each slide, and speaker notes before composing visuals |
| Turn documents into lists and cards | The audience has to reconstruct relationships and processes | Visualize comparisons, flows, architecture, and state changes; keep supporting detail in notes |
| Animate everything on entrance | Motion draws attention without explaining what changed | Use sequential focus, moving tokens, SVG pulses, and synchronized captions to explain the actual process |
| Write a different deck from scratch each time | Navigation, scaling, and presentation controls take repeated engineering work | Reuse a starter engine and edit only slide content and styling |
| Check only the first static frame | Text clipping and broken intermediate animation states remain undetected | Check overflow and inspect screenshots at selected animation steps |

## Core design

- **One idea per slide:** establish what each slide must communicate. Use a WHY → WHAT → HOW → NEXT narrative where appropriate, and tie solutions back to earlier problems.
- **Quiet visual hierarchy:** white background, neutral grays, and one blue accent; orange, green, and red are reserved for semantic states.
- **Fixed canvas:** author at 1600 × 900 pixels. The engine scales the entire composition to fit the browser window.
- **Motion as explanation:** replay an entrance sequence, focus a diagram step by step, or show a token moving through a system. Ambient motion stays subtle.
- **Reusable implementation:** the bundled starter keeps the engine separate from slide content. HTML, CSS, and JavaScript are assembled into one `index.html`, with local images referenced alongside it.
- **Visual QA:** check safe areas, clipping, overlapping content blocks, layout balance, and animation states before delivery.

## How it works

```mermaid
flowchart LR
    A["Source material + audience"] --> B["Narrative and slide claims"]
    B --> C["Select slide patterns"]
    C --> D["Compose visuals + explanatory motion"]
    D --> E["Build HTML deck"]
    E --> F["Check layout + key animation frames"]
    F -->|Issues found| D
    F -->|Ready| G["Present or share"]
```

### Three layers of animation

| Layer | How it works | Typical use |
| --- | --- | --- |
| Entrance | `data-a` staggers an element's appearance; `data-split` animates a headline | Guide the first reading of a slide |
| Explanatory loop | `data-cycle`, `data-cy`, and `data-step` synchronize focus, state, captions, and movement | Walk through a process, comparison, or architecture |
| Ambient motion | Small CSS animations are active only on the current slide | Indicate that a component is running or a connection is active |

See [animation recipes](references/animation-recipes.md) for implementation patterns, timing, moving tokens, SVG pulses, captions, and FLIP-style card transitions.

## Install

Install the skill and choose a target agent:

```bash
npx skills add contrueCT/animated-html-deck
```

Optionally install it globally for Codex and Claude Code:

```bash
npx skills add contrueCT/animated-html-deck -g -a codex -a claude-code
```

You can also clone the repository and give your agent the path to [SKILL.md](SKILL.md).

## Use

Ask the agent to make a deck from your source material:

```text
Use $animated-html-deck to turn this technical design document into a short
HTML presentation for an engineering team. Animate the architecture so that
the audience can follow the request lifecycle.
```

```text
Use $animated-html-deck to redesign these slides as a clean browser-based
presentation. Preserve the content and ordering; improve only the visual
composition and explanatory motion.
```

```text
Use $animated-html-deck to turn this workflow diagram into an animated slide.
Show the normal path, failure branch, and recovery step with synchronized captions.
```

Agents that support automatic skill selection can load the skill when the request matches its description.

## Try the starter

The starter contains six example slides, including a cover with a concept animation, a problem scene, a comparison matrix, an animated task lifecycle, a screenshot walkthrough, and a closing slide.

Clone the repository and open [assets/starter/index.html](assets/starter/index.html) in a modern browser. No package installation or external runtime is required to play the included demo. Keep its adjacent image assets with the HTML.

```bash
git clone https://github.com/contrueCT/animated-html-deck.git
cd animated-html-deck

# Copy the template before making a new presentation.
cp -R assets/starter ./deck

# Edit deck/src/slides.html, deck/src/slides.css,
# and TITLE / BRAND / CHAPTERS in deck/src/build.py.
python3 deck/src/build.py
```

Open `deck/index.html` in a browser.

| Shortcut | Action |
| --- | --- |
| Left / Right arrow | Previous / next slide |
| G | Slide overview |
| N | Speaker notes |
| F | Fullscreen |

Images marked as zoomable can be clicked for a larger view.

## Quality checks

The QA helper requires Python 3 and a locally installed Chrome or Chromium executable. It checks slide overflow, clipping, and overlapping top-level content, and can freeze explanatory loops at specific steps for visual inspection.

```bash
python3 scripts/qa.py check deck
python3 scripts/qa.py shot deck --slides 1,4 --steps idle,0,2,5
```

Read [QA and pitfalls](references/qa-and-pitfalls.md) for the checklist, output meanings, and known CSS and iframe issues. The checks complement visual review; they do not replace it.

## Compatibility

The repository follows the shared [Agent Skills](https://agentskills.io/) layout and can be used by Codex, Claude Code, or other agents that support Agent Skills or can read a local instruction package.

The starter uses plain HTML/CSS/JavaScript and Python's standard library for building. No Node.js build or frontend framework is required. The skill instructions and demo content are currently written in Chinese. Output is browser-based HTML, not an editable PowerPoint file.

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
