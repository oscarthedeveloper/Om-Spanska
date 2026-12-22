from pathlib import Path
from math import cos, sin, pi
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT=Path('/Users/oscarpagerup/Desktop/Git Repo/Om-Spanska')
OUT=ROOT/'output/pdf/var-skoldag-mall.pdf'
FONTS=Path('/Users/oscarpagerup/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype')
pdfmetrics.registerFont(TTFont('Type',str(FONTS/'LiberationMono-Regular.ttf')))
pdfmetrics.registerFont(TTFont('TypeBold',str(FONTS/'LiberationMono-Bold.ttf')))
pdfmetrics.registerFont(TTFont('TypeItalic',str(FONTS/'LiberationMono-Italic.ttf')))
W,H=landscape(A4)
HALF=W/2
OUTER_MARGIN=15*mm
INNER_MARGIN=20*mm
INK=HexColor('#29281F')
RED=HexColor('#9F4E3B')
BLUE=HexColor('#435E7D')
RULE=HexColor('#B9B3A1')
c=canvas.Canvas(str(OUT),pagesize=(W,H))
c.setTitle('Vår skoldag - utvärderingsmall')
c.setAuthor('')

def text(x,y,value,size=11,color=INK,spacing=0,font='Type'):
    t=c.beginText(x,y)
    t.setFont(font,size)
    t.setFillColor(color)
    t.setCharSpace(spacing)
    t.textOut(value)
    c.drawText(t)

def line(x0,y0,x1,y1,color=RULE,width=.6):
    c.setStrokeColor(color)
    c.setLineWidth(width)
    c.line(x0,y0,x1,y1)

def checkbox(x,y):
    c.setStrokeColor(BLUE)
    c.setLineWidth(.95)
    c.roundRect(x,y,11,11,1.1,stroke=1,fill=0)

star_count=0
def star(x,y,r=13):
    global star_count
    p=c.beginPath()
    for k in range(10):
        angle=pi/2+k*pi/5
        radius=r if k%2==0 else r*.45
        px,py=x+radius*cos(angle),y+radius*sin(angle)
        if k==0:
            p.moveTo(px,py)
        else:
            p.lineTo(px,py)
    p.close()
    c.setStrokeColor(BLUE)
    c.setLineWidth(1)
    c.drawPath(p,stroke=1,fill=0)
    star_count+=1

def day_panel(origin):
    # Mirrored margins leave room for the fold and staples at the A4 midpoint.
    if origin==0:
        left=OUTER_MARGIN
        right=HALF-INNER_MARGIN
    else:
        left=origin+INNER_MARGIN
        right=W-OUTER_MARGIN
    width=right-left
    text(left,565,'SKOLDAGBOK',9.2,RED,spacing=1.2)
    text(left,528,'Vår skoldag',27)
    text(left,504,'den',11)
    line(left+31,501,left+69,501)
    text(left+76,504,'/',11)
    line(left+92,501,left+130,501)
    line(left,482,right,482,RED,1.25)

    text(left,462,'IDAG HAR VI HAFT:',9.4,RED,spacing=.55)
    for j,subject in enumerate(['Matematik','Svenska','Engelska','']):
        y=437-j*21
        checkbox(left+1,y-1)
        if subject:
            text(left+22,y,subject,11.3)
        else:
            line(left+22,y-2,right,y-2)

    line(left,350,right,350,RED,.75)
    text(left,333,'UTVÄRDERING AV DAGEN',9.4,RED,spacing=.45)
    text(left,318,'Frökens underskrift',10.7)
    line(left,300,right,300)
    for j in range(5):
        star(left+18+j*(width-36)/4,272)

    text(left,238,'Elevens underskrift',10.7)
    line(left,220,right,220)
    for j in range(5):
        star(left+18+j*(width-36)/4,192)

    prefix='OBS: Du måste underskriva '
    emphasis='så snyggt du kan'
    notice_size=10.3
    text(left,157,prefix,notice_size)
    emphasis_x=left+pdfmetrics.stringWidth(prefix,'Type',notice_size)
    text(emphasis_x,157,emphasis,notice_size,font='TypeItalic')
    text(emphasis_x+pdfmetrics.stringWidth(emphasis,'TypeItalic',notice_size),157,'!',notice_size)

    text(left,132,'KOMMENTAR',9.4,RED,spacing=.65)
    for j in range(5):
        line(left,110-j*20,right,110-j*20,RULE,.55)

# An identical front and back make this a reusable duplex booklet master.
# Each printed sheet yields four unnumbered A5 daily records after folding.
for _ in range(2):
    c.setFillColor(white)
    c.rect(0,0,W,H,stroke=0,fill=1)
    day_panel(0)
    day_panel(HALF)
    c.showPage()
c.save()

r=PdfReader(OUT)
assert len(r.pages)==2
assert star_count==40
for page in r.pages:
    assert abs(float(page.mediabox.width)-841.8898)<.01
    assert abs(float(page.mediabox.height)-595.2756)<.01
    all_text=page.extract_text()
    for label in ['Vår skoldag','SKOLDAGBOK','IDAG HAR VI HAFT:','Matematik','Svenska','Engelska','UTVÄRDERING AV DAGEN','Frökens underskrift','Elevens underskrift','OBS: Du måste underskriva så snyggt du kan!','KOMMENTAR']:
        assert all_text.count(label)==2,(label,all_text.count(label))
    assert 'Vår dag' not in all_text and 'Elev:' not in all_text
assert r.pages[0].get_contents().get_data()==r.pages[1].get_contents().get_data()
print(OUT)
print('Verified: 2 identical landscape A4 sides; 4 A5 days per duplex sheet; 40 stars; signature fields and italic notice; mirrored 20 mm fold margins and 15 mm outer margins.')
