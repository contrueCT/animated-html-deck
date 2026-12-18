#!/usr/bin/env python3
"""QA helper for 1600x900 HTML decks built from the animated-html-deck starter.

  qa.py check <deck>                                 overflow / clipping / overlap report for every slide
  qa.py shot  <deck> --slides 1,4 --steps idle,0,3   PNG per (slide, step) with timers frozen
                                                     (--slides all = every slide; --out DIR, default <deck>/_qa)

<deck> is the built index.html or the folder containing it. A temporary _qa.html is written next to it
so relative asset paths keep working, and removed afterwards.
"""
import argparse
import html
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent

FREEZE_HEAD = """<script>(function(){var q=new URLSearchParams(location.search);if(!q.has('step'))return;
var T=window.setTimeout;window.setTimeout=function(f,d){return (d||0)>=500?0:T.apply(window,arguments);};
window.__QA_STEP=q.get('step')==='idle'?-1:+q.get('step');})();</script>"""

FREEZE_TAIL = """<script>addEventListener('load',function(){var st=window.__QA_STEP;if(st==null)return;
var css=document.createElement('style');css.textContent='.slide [data-a],.sw-w{animation:none!important;opacity:1!important}';
document.head.appendChild(css);if(st<0)return;
document.querySelectorAll('.slide.active [data-cycle]').forEach(function(box){
var items=[].slice.call(box.querySelectorAll('[data-cy]')).map(function(el){return {el:el,at:el.dataset.cy.split(' ').map(Number)};});
if(!items.length)return;var total=Math.max.apply(null,[].concat.apply([],items.map(function(i){return i.at;})))+1+Number(box.dataset.rest||0);
var s=st%total;box.dataset.step=s;items.forEach(function(i){i.el.classList.toggle('cur',i.at.indexOf(s)>=0);
i.el.classList.toggle('done',i.at.every(function(a){return a<s;}));});});});</script>"""


def chrome():
    for c in ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              "/Applications/Chromium.app/Contents/MacOS/Chromium",
              shutil.which("google-chrome"), shutil.which("chromium"), shutil.which("chromium-browser")]:
        if c and os.path.exists(c):
            return c
    sys.exit("Chrome/Chromium not found")


def resolve(deck):
    p = Path(deck).resolve()
    return p / "index.html" if p.is_dir() else p


def run(args, budget):
    base = [chrome(), "--headless=new", "--disable-gpu", "--hide-scrollbars",
            "--window-size=1624,924", f"--virtual-time-budget={budget}"]
    return subprocess.run(base + args, capture_output=True, text=True).stdout


def check(index):
    src = index.read_text(encoding="utf-8")
    js = (HERE / "check_overflow.js").read_text(encoding="utf-8")
    tmp = index.with_name("_qa.html")
    tmp.write_text(src.replace("</body>", "<script>" + js + "</script></body>", 1), encoding="utf-8")
    try:
        dom = run(["--dump-dom", tmp.as_uri()], 15000)
    finally:
        tmp.unlink(missing_ok=True)
    m = re.search(r'<pre id="OUT">(.*?)</pre>', dom, re.S)
    print(html.unescape(m.group(1)) if m else "NO OUTPUT (page failed to load?)")


def shot(index, slides, steps, out):
    src = index.read_text(encoding="utf-8")
    total = len(re.findall(r'<section class="slide[\s"]', src))
    nums = range(1, total + 1) if slides == "all" else [int(x) for x in slides.split(",")]
    tmp = index.with_name("_qa.html")
    tmp.write_text(src.replace("<head>", "<head>" + FREEZE_HEAD, 1).replace("</body>", FREEZE_TAIL + "</body>", 1), encoding="utf-8")
    out.mkdir(parents=True, exist_ok=True)
    try:
        for n in nums:
            for st in steps.split(","):
                f = out / f"p{n}-{st}.png"
                run([f"--screenshot={f}", f"{tmp.as_uri()}?step={st}#{n}"], 4000)
                print(f)
    finally:
        tmp.unlink(missing_ok=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["check", "shot"])
    ap.add_argument("deck")
    ap.add_argument("--slides", default="all")
    ap.add_argument("--steps", default="idle")
    ap.add_argument("--out")
    a = ap.parse_args()
    idx = resolve(a.deck)
    if a.mode == "check":
        check(idx)
    else:
        shot(idx, a.slides, a.steps, Path(a.out) if a.out else idx.parent / "_qa")
