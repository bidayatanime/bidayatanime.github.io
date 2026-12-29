#!/usr/bin/env python3
"""Generates placeholder poster art (SVG) for sample episodes.
Replace with real artwork by exporting 2:3 JPG/PNG and updating data/episodes.json."""
import os, math

W, H = 800, 1200
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "posters")
os.makedirs(OUT, exist_ok=True)

def frame(pid, c1, c2, glow, art):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
  <linearGradient id="bg{pid}" x1="0" y1="0" x2="0.3" y2="1">
    <stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/>
  </linearGradient>
  <radialGradient id="gl{pid}" cx="0.5" cy="0.42" r="0.55">
    <stop offset="0" stop-color="{glow}" stop-opacity="0.55"/>
    <stop offset="1" stop-color="{glow}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="fade{pid}" x1="0" y1="0.55" x2="0" y2="1">
    <stop offset="0" stop-color="#000" stop-opacity="0"/>
    <stop offset="1" stop-color="#000" stop-opacity="0.72"/>
  </linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#bg{pid})"/>
<rect width="{W}" height="{H}" fill="url(#gl{pid})"/>
{art}
<rect width="{W}" height="{H}" fill="url(#fade{pid})"/>
<rect x="14" y="14" width="{W-28}" height="{H-28}" rx="10" fill="none" stroke="#f5efe1" stroke-opacity="0.10" stroke-width="2"/>
</svg>'''

GOLD = "#e2c98d"; EM = "#b3e0c9"; CREAM = "#f5efe1"

def electricity():
    a = []
    for i, r in enumerate([120, 190, 265, 345]):
        a.append(f'<circle cx="400" cy="470" r="{r}" fill="none" stroke="{EM}" stroke-opacity="{0.30-0.06*i:.2f}" stroke-width="2"/>')
    a.append(f'<path d="M430 250 L350 500 L405 500 L365 700 L470 455 L412 455 Z" fill="{GOLD}" fill-opacity="0.92"/>')
    a.append(f'<path d="M430 250 L350 500 L405 500 L365 700 L470 455 L412 455 Z" fill="none" stroke="{CREAM}" stroke-opacity="0.35" stroke-width="2"/>')
    for i in range(3):
        a.append(f'<path d="M{i*40+150} 820 q60 -40 120 0 t120 0 t120 0" fill="none" stroke="{EM}" stroke-opacity="0.25" stroke-width="3"/>')
    return "".join(a)

def camera():
    a = [f'<circle cx="400" cy="470" r="235" fill="none" stroke="{GOLD}" stroke-opacity="0.55" stroke-width="3"/>']
    for i in range(6):
        ang = math.radians(i * 60)
        x1, y1 = 400 + 235*math.cos(ang), 470 + 235*math.sin(ang)
        x2, y2 = 400 + 235*math.cos(ang+math.radians(60)), 470 + 235*math.sin(ang+math.radians(60))
        a.append(f'<path d="M{x1:.0f} {y1:.0f} L400 470 L{x2:.0f} {y2:.0f}" fill="none" stroke="{CREAM}" stroke-opacity="0.22" stroke-width="2"/>')
    a.append(f'<circle cx="400" cy="470" r="95" fill="{EM}" fill-opacity="0.10" stroke="{EM}" stroke-opacity="0.6" stroke-width="2"/>')
    a.append(f'<circle cx="400" cy="470" r="34" fill="{GOLD}" fill-opacity="0.9"/>')
    return "".join(a)

def flight():
    a = [f'<path d="M0 700 H800" stroke="{EM}" stroke-opacity="0.35" stroke-width="2"/>']
    for i, y in enumerate([300, 380, 460]):
        a.append(f'<path d="M120 {y} q280 -150 560 -30" fill="none" stroke="{CREAM}" stroke-opacity="{0.5-0.12*i:.2f}" stroke-width="{4-0.6*i:.1f}" stroke-linecap="round"/>')
    a.append(f'<path d="M470 300 l60 -60 l10 70" fill="none" stroke="{GOLD}" stroke-width="3" stroke-linecap="round"/>')
    for i in range(5):
        a.append(f'<circle cx="{120+i*140}" cy="{760+i*20}" r="3" fill="{GOLD}" fill-opacity="0.5"/>')
    return "".join(a)

def gold():
    a = []
    for i in range(5):
        cy = 700 - i*54
        a.append(f'<ellipse cx="400" cy="{cy}" rx="{150-i*8}" ry="{40-i*2}" fill="{GOLD}" fill-opacity="{0.20+0.09*i:.2f}" stroke="{GOLD}" stroke-opacity="0.7" stroke-width="2"/>')
    for i in range(14):
        ang = math.radians(i * 25.7)
        a.append(f'<path d="M{400+170*math.cos(ang):.0f} {480+170*math.sin(ang):.0f} L{400+330*math.cos(ang):.0f} {480+330*math.sin(ang):.0f}" stroke="{GOLD}" stroke-opacity="0.16" stroke-width="2"/>')
    return "".join(a)

def oil():
    a = [f'<path d="M400 230 C 520 400, 590 520, 590 640 a190 190 0 0 1 -380 0 C 210 520, 280 400, 400 230 Z" fill="#0a1410" fill-opacity="0.75" stroke="{EM}" stroke-opacity="0.45" stroke-width="2.5"/>',
         f'<path d="M300 760 L400 470 L500 760 Z" fill="none" stroke="{GOLD}" stroke-opacity="0.65" stroke-width="3"/>',
         f'<path d="M300 760 H500" stroke="{GOLD}" stroke-opacity="0.65" stroke-width="3"/>']
    for i in range(6):
        a.append(f'<circle cx="{330+i*30}" cy="{860+ (i%3)*18}" r="{6-i*0.6:.1f}" fill="{EM}" fill-opacity="0.35"/>')
    return "".join(a)

def rome():
    a = []
    for i, x in enumerate([210, 400, 590]):
        r = 95 if i == 1 else 78
        a.append(f'<path d="M{x-r} 640 v-70 a{r} {r} 0 0 1 {2*r} 0 v70" fill="none" stroke="{GOLD}" stroke-opacity="0.7" stroke-width="3"/>')
    a.append(f'<path d="M150 640 H650" stroke="{CREAM}" stroke-opacity="0.35" stroke-width="3"/>')
    for i in range(7):
        a.append(f'<path d="M{140+i*90} 700 h60" stroke="{EM}" stroke-opacity="0.3" stroke-width="2"/>')
    a.append(f'<circle cx="400" cy="330" r="60" fill="{GOLD}" fill-opacity="0.18" stroke="{GOLD}" stroke-opacity="0.5" stroke-width="2"/>')
    return "".join(a)

def universe():
    a = []
    for i, r in enumerate([60, 130, 210, 300, 390]):
        a.append(f'<circle cx="400" cy="500" r="{r}" fill="none" stroke="{EM}" stroke-opacity="{0.35-0.055*i:.2f}" stroke-width="2"/>')
    a.append(f'<circle cx="400" cy="500" r="34" fill="{CREAM}" fill-opacity="0.9"/>')
    import random
    random.seed(7)
    for _ in range(90):
        x, y = random.randint(30, 770), random.randint(30, 1170)
        a.append(f'<circle cx="{x}" cy="{y}" r="{random.choice([1,1,1.5,2])}" fill="{CREAM}" fill-opacity="{random.uniform(0.15,0.6):.2f}"/>')
    return "".join(a)

def humans():
    a = [f'<circle cx="400" cy="560" r="180" fill="{GOLD}" fill-opacity="0.14"/>',
         f'<path d="M220 560 a180 180 0 0 1 360 0" fill="none" stroke="{GOLD}" stroke-opacity="0.75" stroke-width="3"/>',
         f'<path d="M120 560 H680" stroke="{CREAM}" stroke-opacity="0.4" stroke-width="3"/>']
    for i, x in enumerate([300, 500]):
        a.append(f'<ellipse cx="{x}" cy="{700+i*60}" rx="34" ry="16" fill="{EM}" fill-opacity="0.22" stroke="{EM}" stroke-opacity="0.4" stroke-width="2"/>')
    return "".join(a)

specs = [
    ("electricity", "#0a1a2b", "#050d14", "#3aa0c9", electricity),
    ("camera",     "#1a1030", "#0a0714", "#7b5bc9", camera),
    ("first-flight","#0d2233", "#06121a", "#4aa8b8", flight),
    ("gold",       "#241a08", "#100b04", "#c9a24a", gold),
    ("oil",        "#0d1414", "#050a09", "#2f8f74", oil),
    ("rome",       "#22150e", "#0d0806", "#b06a3c", rome),
    ("universe",   "#0a1024", "#04060f", "#4b5fd0", universe),
    ("first-humans","#1b1408", "#0a0703", "#c9a25a", humans),
]
def wide(pid, c1, c2, glow, art):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 700" width="1600" height="700">
<defs>
  <linearGradient id="wbg{pid}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/>
  </linearGradient>
  <radialGradient id="wgl{pid}" cx="0.55" cy="0.5" r="0.6">
    <stop offset="0" stop-color="{glow}" stop-opacity="0.5"/>
    <stop offset="1" stop-color="{glow}" stop-opacity="0"/>
  </radialGradient>
</defs>
<rect width="1600" height="700" fill="url(#wbg{pid})"/>
<rect width="1600" height="700" fill="url(#wgl{pid})"/>
<g transform="translate(860,340) scale(0.52) translate(-400,-500)">{art}</g>
<linearGradient id="wfade{pid}" x1="0" y1="0.45" x2="0" y2="1"><stop offset="0" stop-color="#0b1813" stop-opacity="0"/><stop offset="1" stop-color="#0b1813" stop-opacity="0.75"/></linearGradient>
<rect width="1600" height="700" fill="url(#wfade{pid})"/>
</svg>'''

def thumb(pid, c1, c2, glow, art):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
<defs>
  <linearGradient id="tbg{pid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>
  <radialGradient id="tgl{pid}" cx="0.55" cy="0.5" r="0.65"><stop offset="0" stop-color="{glow}" stop-opacity="0.5"/><stop offset="1" stop-color="{glow}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="800" height="450" fill="url(#tbg{pid})"/><rect width="800" height="450" fill="url(#tgl{pid})"/>
<g transform="translate(440,215) scale(0.34) translate(-400,-500)">{art}</g>
</svg>'''

for pid, c1, c2, glow, fn in specs:
    art = fn()
    svg = frame(pid.replace("-", ""), c1, c2, glow, art)
    open(os.path.join(OUT, pid + ".svg"), "w", encoding="utf-8").write(svg)
    open(os.path.join(OUT, pid + "-wide.svg"), "w", encoding="utf-8").write(wide(pid.replace("-", ""), c1, c2, glow, art))
    open(os.path.join(OUT, pid + "-thumb.svg"), "w", encoding="utf-8").write(thumb(pid.replace("-", ""), c1, c2, glow, art))
print("posters:", sorted(os.listdir(OUT)))
