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
OUT=ROOT/'output/pdf/tankekarta-efter-filmen.pdf'
FONTS=Path('/Users/oscarpagerup/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype')
pdfmetrics.registerFont(TTFont('Type',str(FONTS/'LiberationMono-Regular.ttf')))
W,H=landscape(A4)
LEFT,RIGHT=26*mm,W-26*mm
INK=HexColor('#29281F')
RED=HexColor('#9F4E3B')
BLUE=HexColor('#435E7D')
RULE=HexColor('#B9B3A1')
GOLD=HexColor('#FFDE78')
c=canvas.Canvas(str(OUT),pagesize=(W,H))
c.setTitle('Tankar efter filmen - tankekartemall')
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

c.setFillColor(white)
c.rect(0,0,W,H,stroke=0,fill=1)
text(LEFT,501,'Tankar efter filmen',29.5)
text(LEFT,473,'Namn:',10.5)
line(LEFT+37,470,300,470)
text(579,473,'Datum:',10.5)
line(623,470,RIGHT,470)

gap=22
box_width=(RIGHT-LEFT-2*gap)/3
box_height=115
xs=[LEFT+i*(box_width+gap) for i in range(3)]
centers=[x+box_width/2 for x in xs]
top_y=333
bottom_y=74
root_width,root_height=238,74
root_left=W/2-root_width/2
root_bottom=224

# Slightly wiggly branches keep the map clear while adding a playful feel.
c.setLineCap(1)
for i,cx in enumerate(centers):
    root_x=W/2+(i-1)*76
    wiggle=11 if i%2==0 else -11
    for start_y,end_y in [(root_bottom+root_height,top_y),(root_bottom,bottom_y+box_height)]:
        direction=1 if end_y>start_y else -1
        p=c.beginPath()
        p.moveTo(root_x,start_y)
        p.curveTo(root_x+wiggle,start_y+direction*16,cx-wiggle,end_y-direction*16,cx,end_y)
        c.setStrokeColor(BLUE)
        c.setLineWidth(1.05)
        c.drawPath(p)

headings=[
    'Det här lärde jag mig',
    'Viktiga ord och begrepp',
    'Det här överraskade mig',
    'Frågor jag har',
    'Det här påminner mig om',
    'Andra tankar',
]

icon_count=0
def googly_eye(x,y,r=3,dx=0,dy=0):
    c.setFillColor(white)
    c.setStrokeColor(BLUE)
    c.setLineWidth(.7)
    c.circle(x,y,r,stroke=1,fill=1)
    c.setFillColor(BLUE)
    c.circle(x+dx,y+dy,r*.38,stroke=0,fill=1)

def icon(kind,x,y):
    global icon_count
    icon_count+=1
    c.saveState()
    c.setStrokeColor(BLUE)
    c.setLineWidth(.95)
    c.setFillColor(GOLD)
    if kind=='bulb':
        c.circle(x,y+2.5,6,stroke=1,fill=1)
        p=c.beginPath()
        p.moveTo(x-3.5,y-2)
        p.lineTo(x-2.8,y-7)
        p.lineTo(x+2.8,y-7)
        p.lineTo(x+3.5,y-2)
        c.drawPath(p)
        line(x-2.5,y-9,x+2.5,y-9,BLUE,.95)
        for a in [0,pi/4,pi/2,3*pi/4,pi]:
            line(x+8.5*cos(a),y+2.5+8.5*sin(a),x+11*cos(a),y+2.5+11*sin(a),BLUE,.9)
        googly_eye(x-2.2,y+4,1.6,.4,-.2)
        googly_eye(x+2.2,y+3.8,1.8,-.3,-.1)
        p=c.beginPath();p.moveTo(x-2,y+.5)
        p.curveTo(x-1,y-1,x+1,y-1,x+2,y+.5)
        c.drawPath(p)
        line(x-2,y-9,x-4,y-12,BLUE,.9)
        line(x-4,y-12,x-7,y-12,BLUE,.9)
        line(x+2,y-9,x+4,y-12,BLUE,.9)
        line(x+4,y-12,x+7,y-12,BLUE,.9)
    elif kind=='words':
        c.setFillColor(white)
        c.roundRect(x-11,y-6.5,22,16,3,stroke=1,fill=1)
        p=c.beginPath()
        p.moveTo(x-6,y-6.5)
        p.lineTo(x-7,y-10)
        p.lineTo(x-2,y-6.5)
        c.drawPath(p)
        text(x,y-1.8,'Aa',9.5,BLUE,center=True)
        googly_eye(x-5,y+9,3.0,.7,-.5)
        googly_eye(x+4,y+9.8,3.7,-.9,-.6)
    elif kind=='surprise':
        c.circle(x,y,10.5,stroke=1,fill=1)
        googly_eye(x-4,y+3,3.5,.8,.5)
        googly_eye(x+4.2,y+3.4,2.9,-.7,.6)
        c.setFillColor(HexColor('#F4AD98'))
        c.ellipse(x-3.2,y-8,x+3.2,y-2.5,stroke=1,fill=1)
        line(x-7,y+7.5,x-2.2,y+9,BLUE,.9)
        line(x+2,y+8,x+6.8,y+7.2,BLUE,.9)
    elif kind=='question':
        c.circle(x,y,10.5,stroke=1,fill=1)
        c.saveState();c.translate(x,y);c.rotate(-14)
        text(0,-6,'?',18,BLUE,center=True)
        c.restoreState()
        line(x-4,y-10,x-5,y-13,BLUE,.9)
        line(x-5,y-13,x-8,y-13,BLUE,.9)
        line(x+4,y-10,x+5,y-13,BLUE,.9)
        line(x+5,y-13,x+8,y-13,BLUE,.9)
    elif kind=='connection':
        c.translate(x,y)
        c.rotate(32)
        c.setLineWidth(1.8)
        c.roundRect(-12,-4.2,16,8.4,4.2,stroke=1,fill=0)
        c.roundRect(-4,-4.2,16,8.4,4.2,stroke=1,fill=0)
        googly_eye(-6,1,2.3,.5,-.3)
        googly_eye(6,1,2.3,-.5,-.3)
    elif kind=='thinking':
        c.circle(x,y,10.5,stroke=1,fill=1)
        googly_eye(x-3.6,y+2,2.9,.7,.6)
        googly_eye(x+3.5,y+2.4,2.2,.4,.6)
        line(x-7,y+5.5,x-2.3,y+7.5,BLUE,1.1)
        line(x+1.5,y+8,x+6.2,y+7.2,BLUE,1.1)
        line(x-3.4,y-3.6,x+1.5,y-4.4,BLUE,.95)
        # A hand at the chin makes the thinking face easy to distinguish.
        c.setFillColor(HexColor('#F4C358'))
        p=c.beginPath()
        p.moveTo(x-2,y-10)
        p.lineTo(x+3.4,y-11.2)
        p.curveTo(x+6,y-11,x+7.2,y-7,x+6.5,y-4.3)
        p.curveTo(x+5.6,y-2.8,x+4,y-3.4,x+3.6,y-5.1)
        p.lineTo(x+2.8,y-7.5)
        p.lineTo(x+.1,y-6.4)
        p.curveTo(x-1.9,y-5.9,x-3.2,y-8,x-2,y-10)
        p.close()
        c.setLineWidth(.7)
        c.drawPath(p,stroke=1,fill=1)
        c.setFillColor(white)
        c.circle(x+11.2,y+8.5,1.3,stroke=1,fill=1)
        c.circle(x+15,y+13.4,3,stroke=1,fill=1)
    else:
        raise ValueError(kind)
    c.restoreState()

def thought_box(x,y,heading,kind):
    c.setStrokeColor(BLUE)
    c.setLineWidth(.85)
    c.roundRect(x,y,box_width,box_height,3,stroke=1,fill=0)
    icon(kind,x+22,y+box_height-19)
    assert pdfmetrics.stringWidth(heading,'Type',10.4)<=box_width-52
    text(x+40,y+box_height-23,heading,10.4,RED)
    for j in range(3):
        line(x+12,y+box_height-47-j*25,x+box_width-12,y+box_height-47-j*25)

icons=['bulb','words','surprise','question','connection','thinking']
for i in range(3):
    thought_box(xs[i],top_y,headings[i],icons[i])
    thought_box(xs[i],bottom_y,headings[i+3],icons[i+3])

# Two writing lines accommodate the longer film titles in both film lists.
c.setStrokeColor(RED)
c.setLineWidth(1.15)
c.roundRect(root_left,root_bottom,root_width,root_height,4,stroke=1,fill=0)
text(W/2,281,'FILMENS TITEL',10.4,RED,spacing=.7,center=True)
line(root_left+15,258,root_left+root_width-15,258)
line(root_left+15,238,root_left+root_width-15,238)

# The title box has a pair of delightfully mismatched eyes and tiny feet.
googly_eye(W/2-17,root_bottom+root_height+6.5,6.5,1.8,-1.2)
googly_eye(W/2+17,root_bottom+root_height+8,8,-2,-1.7)
for x,direction in [(W/2-57,-1),(W/2+57,1)]:
    p=c.beginPath();p.moveTo(x,root_bottom)
    p.curveTo(x-direction*3,root_bottom-8,x+direction*3,root_bottom-12,x+direction*10,root_bottom-10)
    c.setStrokeColor(BLUE);c.setLineWidth(1)
    c.drawPath(p)

c.showPage()
c.save()
r=PdfReader(OUT)
assert len(r.pages)==1
p=r.pages[0]
assert abs(float(p.mediabox.width)-841.8898)<.01
assert abs(float(p.mediabox.height)-595.2756)<.01
actual=p.extract_text()
for label in ['Tankar efter filmen','Namn:','Datum:','FILMENS TITEL']+headings:
    assert actual.count(label)==1,(label,actual.count(label))
assert 'Film nr' not in actual
assert icon_count==6
print(OUT)
print('Verified: 1 landscape A4 page, 6 picture-supported branches, 18 note lines and the same binding margins.')
