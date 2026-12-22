from pathlib import Path
from random import Random
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT = Path('/Users/oscarpagerup/Desktop/Git Repo/Om-Spanska')
OUT = ROOT / 'output/pdf/vagen-till-1000-armhavningar.pdf'
FONTS = Path('/Users/oscarpagerup/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype')
for name, fn in [('Type', 'LiberationMono-Regular.ttf'), ('TypeBold', 'LiberationMono-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONTS / fn)))

W, H = A4
c = canvas.Canvas(str(OUT), pagesize=A4)
c.setTitle('Vägen till ett tusen')
c.setAuthor('')
PAPER = HexColor('#FFFFFF')
INK = HexColor('#29281F')
RED = HexColor('#9F4E3B')
BLUE = HexColor('#435E7D')
RULE = HexColor('#B9B3A1')
SAND = HexColor('#FFFFFF')

def text(x, y, value, size=11, color=INK, bold=False, center=False, spacing=None):
    t = c.beginText()
    t.setFont('TypeBold' if bold else 'Type', size)
    t.setFillColor(color)
    if spacing is not None:
        t.setCharSpace(spacing)
    if center:
        width=pdfmetrics.stringWidth(value, 'TypeBold' if bold else 'Type', size)
        width += (len(value)-1)*(spacing or 0)
        x -= width/2
    t.setTextOrigin(x,y)
    t.textOut(value)
    c.drawText(t)

def line(x1,y1,x2,y2,color=RULE,width=.55):
    c.setStrokeColor(color)
    c.setLineWidth(width)
    c.line(x1,y1,x2,y2)

# Flat paper, rather than a photograph of paper: all content prints sharply.
c.setFillColor(PAPER)
c.rect(0,0,W,H,stroke=0,fill=1)
rng = Random(37)
c.setStrokeColor(HexColor('#FFFFFF'))
c.setLineWidth(.12)
for _ in range(1500):
    x,y=rng.uniform(0,W),rng.uniform(0,H)
    c.line(x,y,x+rng.uniform(.2,1.5),y+rng.uniform(-.15,.15))

# Keep both long edges clear for hole punching, including duplex printing.
c.saveState()
binding_margin=26*mm
binding_scale=(W-2*binding_margin)/(570-26)
c.translate(binding_margin-26*binding_scale,(1-binding_scale)*H/2)
c.scale(binding_scale,binding_scale)

text(40,798,'MITT MÅL',11,RED,spacing=2.0)
text(367,798,'NAMN',9.3,RED,spacing=1.1)
line(405,795,555,795,RED,.55)
text(40,750,'Vägen till',34)
text(40,710,'ett tusen.',34)
line(40,687,555,687,RED,1.45)
text(40,660,'Jag skall göra ett tusen:',11)
line(211,657,555,657,RULE,.65)

# A ruled ledger of blue stamped checkpoints, connected in reading order.
LEFT, RIGHT = 40,555
TOP, STEP = 614,49
COL = (RIGHT-LEFT)/10
CENTERS=[LEFT+(i+.5)*COL for i in range(10)]
text(40,634,'START',8.6,RED,spacing=1.0)
line(LEFT,TOP,RIGHT,TOP,RED,.9)
line(LEFT,TOP,LEFT,TOP-STEP*10,RED,.65)
line(RIGHT,TOP,RIGHT,TOP-STEP*10,RED,.65)
for row in range(1,11):
    y=TOP-row*STEP
    line(LEFT,y,RIGHT,y,RULE,.5)

checkpoint_labels=[]
for row in range(10):
    y=TOP-(row+.5)*STEP
    direction=1 if row%2==0 else -1
    row_centers=CENTERS if direction==1 else list(reversed(CENTERS))
    for col,x in enumerate(row_centers):
        n=(row*10+col+1)*10
        label='1 000' if n==1000 else str(n)
        checkpoint_labels.append(label)
        # Small changes of angle echo the hand-stamped dates in the reference.
        angle=rng.uniform(-1.2,1.2)
        c.saveState()
        c.translate(x,y)
        c.rotate(angle)
        c.setStrokeColor(BLUE)
        c.setLineWidth(.85 if col<9 else 1.1)
        c.roundRect(-21,-16.5,42,33,1.8,fill=0,stroke=1)
        if col==9:
            c.setLineWidth(.35)
            c.roundRect(-18.8,-14.3,37.6,28.6,1,fill=0,stroke=1)
        text(0,-4.3,label,12.4 if n<1000 else 10.6,BLUE,bold=col==9,center=True)
        c.restoreState()
    # A quiet curved arrow carries the route to the next ruled row.
    if row<9:
        edge=RIGHT if direction==1 else LEFT
        bend=edge+direction*14
        p=c.beginPath()
        p.moveTo(edge+direction*1.5,y)
        p.curveTo(bend,y,bend,y-STEP,edge+direction*1.5,y-STEP)
        c.setStrokeColor(RED)
        c.setLineWidth(.75)
        c.drawPath(p)
        xx=edge+direction*2
        yy=y-STEP
        p=c.beginPath()
        p.moveTo(xx+direction*3,yy+2.8)
        p.lineTo(xx,yy)
        p.lineTo(xx+direction*3,yy-2.8)
        c.drawPath(p)

# The manila date strip borrows the material and restrained rules of the pocket.
c.setFillColor(SAND)
c.rect(40,28,515,76,stroke=0,fill=1)
line(40,104,555,104,HexColor('#B69A70'),.75)
text(54,79,'Påbörjades:',11)
line(155,76,537,76,HexColor('#94764E'),.55)
text(54,48,'Målet uppnått:',11)
line(155,45,537,45,HexColor('#94764E'),.55)
c.restoreState()
c.showPage()
c.save()

reader=PdfReader(OUT)
assert len(reader.pages)==1
assert tuple(round(float(x),1) for x in reader.pages[0].mediabox[2:]) == (595.3,841.9)
text_runs=[]
reader.pages[0].extract_text(visitor_text=lambda value,*_: text_runs.append(value.strip()))
lines=reader.pages[0].extract_text().splitlines()
assert [v for v in text_runs if v in checkpoint_labels] == checkpoint_labels
assert len(checkpoint_labels)==100
for label in ['NAMN','Jag skall göra ett tusen:','Påbörjades:','Målet uppnått:']:
    assert label in lines
print(OUT)
print('Verified: 1 A4 page, 100 checkpoints in sequence, required writing fields.')
