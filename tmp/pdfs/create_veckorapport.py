from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT=Path('/Users/oscarpagerup/Desktop/Git Repo/Om-Spanska')
OUT=ROOT/'output/pdf/veckorapport-skola-hem.pdf'
FONTS=Path('/Users/oscarpagerup/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype')
pdfmetrics.registerFont(TTFont('Type',str(FONTS/'LiberationMono-Regular.ttf')))
W,H=A4
LEFT,RIGHT=26*mm,W-26*mm
WIDTH=RIGHT-LEFT
INK=HexColor('#29281F')
RED=HexColor('#9F4E3B')
BLUE=HexColor('#435E7D')
RULE=HexColor('#B9B3A1')
c=canvas.Canvas(str(OUT),pagesize=A4)
c.setTitle('Veckorapport - skola och hem')
c.setAuthor('')

def text(x,y,value,size=11,color=INK,spacing=0,center=False):
    if center:
        x-=(pdfmetrics.stringWidth(value,'Type',size)+(len(value)-1)*spacing)/2
    t=c.beginText(x,y)
    t.setFont('Type',size)
    t.setFillColor(color)
    t.setCharSpace(spacing)
    t.textOut(value)
    c.drawText(t)

def line(x0,y0,x1,y1,color=RULE,width=.55):
    c.setStrokeColor(color)
    c.setLineWidth(width)
    c.line(x0,y0,x1,y1)

def writing_lines(y,count=2,gap=21):
    for j in range(count):
        line(LEFT,y-j*gap,RIGHT,y-j*gap)

def face(x,y,curvature):
    c.setStrokeColor(BLUE)
    c.setLineWidth(1)
    c.circle(x,y,12.7,stroke=1,fill=0)
    c.setFillColor(BLUE)
    c.circle(x-4.2,y+3.7,.9,stroke=0,fill=1)
    c.circle(x+4.2,y+3.7,.9,stroke=0,fill=1)
    if curvature==0:
        line(x-5,y-4,x+5,y-4,BLUE,1)
    else:
        p=c.beginPath()
        p.moveTo(x-5.4,y-3.6)
        p.curveTo(x-3.3,y-3.6-curvature,x+3.3,y-3.6-curvature,x+5.4,y-3.6)
        c.drawPath(p,stroke=1,fill=0)

c.setFillColor(white)
c.rect(0,0,W,H,stroke=0,fill=1)
text(LEFT,803,'SKOLA & HEM',10,RED,spacing=1.1)
text(LEFT,760,'Veckorapport',32)

text(LEFT,727,'Elev:',11)
line(LEFT+37,724,RIGHT-165,724)
text(RIGHT-142,727,'Vecka:',11)
line(RIGHT-94,724,RIGHT,724)
text(LEFT,704,'Datum:',10.5)
line(LEFT+45,701,RIGHT,701)
line(LEFT,681,RIGHT,681,RED,1.2)

text(LEFT,662,'FRÖKENS ÅTERKOPPLING',10,RED,spacing=.65)
labels=['Jobbig','Lite jobbig','Okej','Bra','Väldigt bra']
for i,(label,curve) in enumerate(zip(labels,[-5,-2.5,0,2.5,5])):
    x=LEFT+30+i*(WIDTH-60)/4
    face(x,610,curve)
    text(x,585,label,9.2,BLUE,center=True)

text(LEFT,542,'Det här har fungerat bra',11)
writing_lines(521)
text(LEFT,477,'Det här behöver eleven stöd med',11)
writing_lines(456)
text(LEFT,412,'Nästa vecka hjälps vi åt med',11)
writing_lines(391)

line(LEFT,352,RIGHT,352,RED,.8)
text(LEFT,334,'ÅTERKOPPLING HEMIFRÅN',10,RED,spacing=.65)
text(LEFT,312,'Så har vi upplevt veckan hemma',11)
writing_lines(291,count=4,gap=24)
text(LEFT,190,'Det här vill vi att fröken känner till',11)
writing_lines(169,count=5,gap=24)

c.showPage()
c.save()

r=PdfReader(OUT)
assert len(r.pages)==1
page=r.pages[0]
assert abs(float(page.mediabox.width)-595.2756)<.01
assert abs(float(page.mediabox.height)-841.8898)<.01
actual=page.extract_text()
for expected in ['Veckorapport','Elev:','Vecka:','FRÖKENS ÅTERKOPPLING','Det här har fungerat bra','Det här behöver eleven stöd med','Nästa vecka hjälps vi åt med','ÅTERKOPPLING HEMIFRÅN','Så har vi upplevt veckan hemma','Det här vill vi att fröken känner till']+labels:
    assert expected in actual,expected
for removed in ['Så har veckan känts för eleven','Frökens underskrift','Förälders underskrift','Vi följer upp igen:','Ringa in det ansikte som passar bäst.']:
    assert removed not in actual,removed
assert actual.count('Datum:')==1
print(OUT)
print('Verified: one portrait A4 page, five mood choices, school and home feedback, nine home writing lines, no signature or follow-up fields, one date field at the top.')
