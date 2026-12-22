from pathlib import Path
from math import sin, cos, pi
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, Color, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT = Path('/Users/oscarpagerup/Desktop/Git Repo/Om-Spanska')
OUT = ROOT / 'output/pdf/vagen-till-1000-armhavningar.pdf'
OUT.parent.mkdir(parents=True, exist_ok=True)
FONT = Path('/Users/oscarpagerup/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype')
pdfmetrics.registerFont(TTFont('Rubik', str(FONT / 'Rubik-Regular.ttf')))
pdfmetrics.registerFont(TTFont('RubikBold', str(FONT / 'Rubik-Bold.ttf')))
c = canvas.Canvas(str(OUT), pagesize=A4)
c.setTitle('Mot 1 000 - min bana')
c.setAuthor('')
W,H = A4
INK = HexColor('#243852')
MUTED = HexColor('#52627A')
TEAL = HexColor('#007B77')
CORAL = HexColor('#C64D39')
GOLD = HexColor('#FFD365')

def text(x, y, s, size=11, color=INK, bold=False, center=False):
    c.setFillColor(color)
    c.setFont('RubikBold' if bold else 'Rubik', size)
    (c.drawCentredString if center else c.drawString)(x,y,s)

def rounded(x,y,w,h,r,fill,stroke=None,width=1):
    c.setFillColor(fill)
    c.setStrokeColor(stroke or fill)
    c.setLineWidth(width)
    c.roundRect(x,y,w,h,r,fill=1,stroke=bool(stroke))

def line(x1,y1,x2,y2,color=INK,width=1):
    c.setStrokeColor(color);c.setLineWidth(width);c.line(x1,y1,x2,y2)

def star(x,y,r,fill,rotation=pi/2):
    p=c.beginPath()
    for k in range(10):
        a=rotation+k*pi/5
        rr=r if k%2==0 else r*.46
        xx,yy=x+rr*cos(a),y+rr*sin(a)
        if k==0:p.moveTo(xx,yy)
        else:p.lineTo(xx,yy)
    p.close();c.setFillColor(fill);c.drawPath(p,fill=1,stroke=0)

def smile(x,y,r):
    c.setFillColor(INK)
    c.circle(x-r*.27,y+r*.12,r*.07,fill=1,stroke=0)
    c.circle(x+r*.27,y+r*.12,r*.07,fill=1,stroke=0)
    p=c.beginPath();p.moveTo(x-r*.25,y-r*.12)
    p.curveTo(x-r*.15,y-r*.37,x+r*.15,y-r*.37,x+r*.25,y-r*.12)
    c.setStrokeColor(INK);c.setLineWidth(1.5);c.drawPath(p)

def rocket(x,y):
    c.saveState();c.translate(x,y);c.rotate(-18)
    # Flame, fins and a rounded body, all vector artwork.
    p=c.beginPath();p.moveTo(-10,-16);p.lineTo(0,-43);p.lineTo(10,-16);p.close()
    c.setFillColor(GOLD);c.drawPath(p,fill=1,stroke=0)
    p=c.beginPath();p.moveTo(-15,7);p.lineTo(-27,-18);p.lineTo(-12,-13);p.close()
    c.setFillColor(HexColor('#F18773'));c.drawPath(p,fill=1,stroke=0)
    p=c.beginPath();p.moveTo(15,7);p.lineTo(27,-18);p.lineTo(12,-13);p.close()
    c.drawPath(p,fill=1,stroke=0)
    p=c.beginPath();p.moveTo(-14,-17);p.curveTo(-22,14,-12,38,0,46)
    p.curveTo(12,38,22,14,14,-17);p.close()
    c.setFillColor(HexColor('#DFF4EF'));c.setStrokeColor(TEAL);c.setLineWidth(1.5)
    c.drawPath(p,fill=1,stroke=1)
    c.setFillColor(TEAL);c.circle(0,16,9,fill=1,stroke=0)
    c.setFillColor(white);c.circle(2,19,3,fill=1,stroke=0)
    c.restoreState()

# Simple header, personal goal and name field.
text(371,807,'Namn:',11,bold=True)
line(411,805,563,805,HexColor('#AEBCC8'))
text(32,754,'Mot 1 000!',43,INK,True)
c.saveState()
c.translate(513,754)
c.scale(.70,.70)
rocket(0,0)
c.restoreState()
star(552,781,8,GOLD)
star(465,786,5,HexColor('#F18773'))
star(554,737,5,HexColor('#70BDB1'))
text(34,705,'Jag skall göra ett tusen:',14,bold=True)
line(211,703,563,703,HexColor('#AEBCC8'))

# One continuous route: ten rows of ten cumulative checkpoints.
xs=[61+i*(473/9) for i in range(10)]
ys=[650-i*56 for i in range(10)]
c.setLineCap(1);c.setLineJoin(1)
c.setStrokeColor(HexColor('#CBD9E1'));c.setLineWidth(8)
p=c.beginPath();p.moveTo(xs[0]-20,ys[0])
for row,y in enumerate(ys):
    direction = 1 if row%2==0 else -1
    start,end = (xs[0],xs[-1]) if direction==1 else (xs[-1],xs[0])
    p.lineTo(end,y)
    if row<9:
        bend=end+direction*32
        p.curveTo(bend,y,bend,ys[row+1],end,ys[row+1])
c.drawPath(p)
text(39,679,'START',8.5,TEAL,True)
# Tiny start flag.
line(30,639,30,665,TEAL,1.5)
p=c.beginPath();p.moveTo(30,665);p.lineTo(42,661);p.lineTo(30,657);p.close()
c.setFillColor(TEAL);c.drawPath(p,fill=1,stroke=0)

tones=[('#E3F4EF','#70B5A6'),('#EDF0FC','#96A6D4'),('#FFF0DB','#DAAF72'),('#FBE9ED','#D7A0AB')]
expected=[]
for row,y in enumerate(ys):
    order=xs if row%2==0 else list(reversed(xs))
    fill,border=map(HexColor,tones[row%4])
    for j,x in enumerate(order):
        n=(row*10+j+1)*10;expected.append(n)
        milestone = j==9
        bg = GOLD if milestone else fill
        edge = HexColor('#B98023') if milestone else border
        rounded(x-22,y-21,44,42,8,bg,edge,1.1 if milestone else .9)
        text(x,y-5,'1 000' if n==1000 else str(n),14 if n<1000 else 12.4,INK,True,True)
    # The turn has a directional arrow, making the reading order explicit.
    if row<9:
        xx=(xs[-1]+24) if row%2==0 else (xs[0]-24)
        yy=y-28
        c.setStrokeColor(MUTED);c.setLineWidth(1.25)
        p=c.beginPath();p.moveTo(xx-3,yy+2);p.lineTo(xx,yy-2);p.lineTo(xx+3,yy+2)
        c.drawPath(p)

# Space to write the dates after starting and completing the route.
text(34,83,'Påbörjades:',12,TEAL,True)
line(121,81,563,81,HexColor('#AEBCC8'))
text(34,45,'Målet uppnått:',12,TEAL,True)
line(143,43,563,43,HexColor('#AEBCC8'))

c.showPage();c.save()

# Check the milestone sequence and text in the saved PDF.
assert expected==list(range(10,1001,10))
reader=PdfReader(OUT)
assert len(reader.pages)==1
txt=reader.pages[0].extract_text()
for n in expected:
    assert ('1 000' if n==1000 else str(n)) in txt
assert all(label in txt for label in ['Namn:', 'Jag skall göra ett tusen:', 'Påbörjades:', 'Målet uppnått:'])
assert all(label not in txt for label in ['MITT STORA ÄVENTYR', 'Mitt armhävningsäventyr', 'Jag heter:', 'Kryssa en ruta', 'MÅL!', 'Varje liten bit'])
print(OUT)
print('Verified: A4, 1 page, 100 cumulative checkpoints, 10–1000.')
