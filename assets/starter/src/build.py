#!/usr/bin/env python3
"""Assemble a single-file index.html from engine parts (src/engine/*) and slide sources (src/slides.*)."""
from pathlib import Path

TITLE = "演示标题 —— 副标题"
BRAND = "分享名称"
# Chapter labels in the bottom bar; a slide's data-ch="k" lights up the k-th label (data-ch="0" = cover, bar hidden).
CHAPTERS = ["WHY · 为什么", "WHAT · 是什么", "HOW · 怎么用", "NEXT · 下一步"]

SRC = Path(__file__).resolve().parent
ROOT = SRC.parent
E = SRC / "engine"


def read(p):
    return p.read_text(encoding="utf-8")


html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{TITLE}</title>
<style>
{read(E / "base.css")}
{read(SRC / "slides.css")}
{read(E / "ui.css")}
</style>
</head>
<body>
<div class="stage">
<div class="deck" id="deck" data-chapters="{' | '.join(CHAPTERS)}">

{read(SRC / "slides.html")}
  <div class="deckbar">
    <div class="db-brand">{BRAND}</div>
    <div class="db-ch" id="dbCh"></div>
    <div class="db-pg" id="dbPg"></div>
  </div>
</div>
</div>

{read(E / "ui.html")}
{read(E / "deck.js")}
{read(E / "extras.js")}
</body>
</html>
"""
(ROOT / "index.html").write_text(html, encoding="utf-8")
print("built", ROOT / "index.html", len(html.splitlines()), "lines")
