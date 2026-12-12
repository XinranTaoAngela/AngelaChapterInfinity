"""Extract Angela's original vector pen strokes into a web font.
Usage: python3 scripts/build-handwriting.py /path/to/two-page-handwriting.pdf
Requires pymupdf, fonttools, brotli. Never rasterizes or redraws the handwriting.
"""
import sys, json
from pathlib import Path
import fitz
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public' / 'handwriting'
OUT.mkdir(exist_ok=True)
doc = fitz.open(sys.argv[1])

def contours(page):
    paths = []
    for drawing in page.get_drawings():
        if drawing['type'] not in ('f', 'fs'): continue
        current = []
        end = None
        for item in drawing['items']:
            if item[0] not in ('c', 'l'): continue
            start = item[1]
            if end is None or abs(start.x-end.x) + abs(start.y-end.y) > .001:
                if current: paths.append(current)
                current = []
            current.append(item)
            end = item[-1]
        if current: paths.append(current)
    return paths

pages = [contours(p) for p in doc]
def bounds(path):
    pts = [point for item in path for point in item[1:]]
    return min(p.x for p in pts), min(p.y for p in pts), max(p.x for p in pts), max(p.y for p in pts)

# Boxes are measured in the reviewed page render (1.3x for letters, 7x for symbols).
boxes = {}
def row(chars, edges, top, bottom, page=0, zoom=1.3):
    for char, left, right in zip(chars, edges, edges[1:]):
        boxes[char] = (page, (left/zoom, top/zoom, right/zoom, bottom/zoom))
row('abcdefg', [49,86,125,160,198,231,268,307], 130,208)
row('hijklmn', [311,349,377,411,449,475,516,555], 127,196)
row('opqrstuvwxyz', [55,95,127,164,198,227,272,310,348,396,433,467,504], 194,275)
row('ABCDEFGHIJKL', [50,101,145,195,244,289,330,372,407,444,474,503,543], 295,350)
row('MNOPQRSTUVWXYZ', [52,102,140,186,225,267,305,335,363,401,436,477,507,536,572], 346,415)
row('陶心然', [94,155,191,252], 447,517)
row('你好', [323,380,439], 447,506)
row('崽', [147,196], 532,600)
row('猫', [332,405], 529,598)
row('世界', [111,148,197], 630,701)
row('宇宙', [239,277,327], 629,698)
row('旅行', [380,444,492], 625,684)
row('游', [444,515], 682,741)
row('0123456789', [114,198,263,341,423,507,584,650,714,768,811], 47,134,1,7)
row(",.;!?'", [209,254,296,336,370,412,439], 158,224,1,7)
row('-:/@&()[]', [439,482,535,580,643,728,781,886,958,1004], 134,217,1,7)
row('{}<>', [236,289,382,466,512], 231,297,1,7)
row('#', [544,589], 232,292,1,7)
row('~', [677,722], 232,278,1,7)
row('·+−×÷^', [742,797,850,909,958,1007,1044], 192,272,1,7)

fb = FontBuilder(1000, isTTF=True)
glyphs = {}; metrics = {}; cmap = {}
pen = TTGlyphPen(None); glyphs['.notdef'] = pen.glyph(); metrics['.notdef'] = (500,0)
pen = TTGlyphPen(None); glyphs['space'] = pen.glyph(); metrics['space'] = (300,0); cmap[32] = 'space'
report = []
for char, (page, box) in boxes.items():
    selected = []
    for path in pages[page]:
        b = bounds(path); cx=(b[0]+b[2])/2; cy=(b[1]+b[3])/2
        if box[0] <= cx < box[2] and box[1] <= cy < box[3]: selected.append(path)
    if not selected: raise ValueError('No strokes for '+char)
    bbs = [bounds(path) for path in selected]
    x0=min(b[0] for b in bbs); y0=min(b[1] for b in bbs); x1=max(b[2] for b in bbs); y1=max(b[3] for b in bbs)
    # Normalize line height, keeping each pen outline and the character's aspect ratio intact.
    base=0; height=650
    if char.islower():
        height=480
        if char in 'bdfhklt': height=690
        if char in 'gjpqy': height=680; base=-190
        if char == 'i': height=650
        if char == 'j': height=840; base=-190
    if ord(char)>0x3000: height=760
    if char in '.,·': height=85; base=15 if char!='·' else 240
    if char in ',;': base=-100
    if char == ',': height=200
    if char in "'": height=160; base=520
    if char in ':;': height=390; base=100 if char==':' else -100
    if char in '-−~': height=85; base=260
    if char in '+×÷<>^': height=330; base=160
    if char in '()[]{}': height=760; base=-80
    scale=height/(y1-y0)
    if ord(char)>0x3000:
        # Chinese characters on one handwritten line retain their relative sizes.
        baselines={'陶':512,'心':512,'然':512,'你':502,'好':502,'崽':594,'猫':590,'世':690,'界':690,'宇':690,'宙':690,'旅':681,'行':681,'游':735}
        scale=760/(60/1.3)
        base=(baselines[char]/1.3-y1)*scale
    width=(x1-x0)*scale
    # Keep narrow lowercase letters narrow, even with their higher ascenders.
    name='uni%04X'%ord(char)
    pen=TTGlyphPen(None); curve=Cu2QuPen(pen,max_err=.6,reverse_direction=True)
    def pt(p): return ((p.x-x0)*scale+65, (y1-p.y)*scale+base)
    for path in selected:
        curve.moveTo(pt(path[0][1]))
        for item in path:
            if item[0]=='c': curve.curveTo(*[pt(p) for p in item[2:]])
            else: curve.lineTo(pt(item[2]))
        curve.closePath()
    glyphs[name]=pen.glyph();metrics[name]=(round(width+130),65);cmap[ord(char)]=name
    report.append({'character':char,'contours':len(selected),'advance':round(width+130)})

# Typographic equivalents use the same original handwritten mark.
for other, original in {'’':"'",'‘':"'",'–':'-','—':'-','‑':'-','“':'"','”':'"','\u00a0':' '}.items():
    if ord(original) in cmap: cmap[ord(other)]=cmap[ord(original)]
# A double quote is two instances of the supplied apostrophe, not a substitute font.
pen=TTGlyphPen(glyphs)
pen.addComponent(cmap[ord("'")],(1,0,0,1,0,0));pen.addComponent(cmap[ord("'")],(1,0,0,1,180,0))
glyphs['quotedbl']=pen.glyph();metrics['quotedbl']=(420,65)
for char in '\"“”':cmap[ord(char)]='quotedbl'
# Ellipsis is composed from three handwritten periods.
pen=TTGlyphPen(glyphs)
for offset in [0,210,420]:pen.addComponent(cmap[46],(1,0,0,1,offset,0))
glyphs['ellipsis']=pen.glyph();metrics['ellipsis']=(650,65);cmap[0x2026]='ellipsis'
fb.setupGlyphOrder(list(glyphs));fb.setupCharacterMap(cmap);fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=1000,descent=-300)
fb.setupNameTable({'familyName':'Angela Hand','styleName':'Regular','uniqueFontIdentifier':'AngelaHand-2026-1','fullName':'Angela Hand Regular','psName':'AngelaHand-Regular','version':'Version 1.0','copyright':'Original handwriting by Xinran Tao (陶心然). Personal portfolio asset.'})
fb.setupOS2(sTypoAscender=1000,sTypoDescender=-300,sTypoLineGap=0,usWinAscent=1100,usWinDescent=350,sxHeight=480,sCapHeight=650)
fb.setupPost();fb.setupMaxp();fb.save(OUT/'angela-hand.ttf');fb.font.flavor='woff2';fb.font.save(OUT/'angela-hand.woff2')
(OUT/'glyph-manifest.json').write_text(json.dumps({'characters':''.join(chr(c) for c in sorted(cmap)), 'glyphs':report},ensure_ascii=False,indent=2))

# Preserve the unmodified signature as a separate reusable vector asset.
selected=[p for p in pages[0] if bounds(p)[1]<104 and bounds(p)[3]<104]
# The handwritten signature sits above all alphabet rows.
selected=[p for p in selected if bounds(p)[1] < 100/1.3 and bounds(p)[3] < 133/1.3]
svg=[]
for path in selected:
    first=path[0][1]; d=f'M{first.x:.3f} {first.y:.3f}'
    for item in path:
        if item[0]=='c':d+='C'+' '.join(f'{p.x:.3f} {p.y:.3f}' for p in item[2:])
        else:d+=f'L{item[2].x:.3f} {item[2].y:.3f}'
    svg.append(d+'Z')
if selected:
    bbs=[bounds(p) for p in selected]; x=min(b[0] for b in bbs);y=min(b[1] for b in bbs);w=max(b[2] for b in bbs)-x;h=max(b[3] for b in bbs)-y
    (OUT/'angela-signature.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x-2} {y-2} {w+4} {h+4}"><path fill="#f1f0ea" d="'+''.join(svg)+'"/></svg>')
print('Created Angela Hand:',len(cmap),'characters;', (OUT/'angela-hand.woff2').stat().st_size,'bytes')
print('Glyph coverage:', ''.join(chr(c) for c in sorted(cmap)))
