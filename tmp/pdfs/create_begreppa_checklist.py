from pathlib import Path
from random import Random
import re
import json
import textwrap
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

ROOT = Path('/Users/oscarpagerup/Desktop/Git Repo/Om-Spanska')
DATA = ROOT / 'tmp/pdfs/begreppa'
OUT = ROOT / 'output/pdf/begreppa-historia-checklista.pdf'
FONT = Path('/Users/oscarpagerup/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype')
for font, file in [('Type','LiberationMono-Regular.ttf'),('TypeBold','LiberationMono-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(font,str(FONT/file)))
episodes=json.loads((DATA/'episodes.json').read_text())
for item in episodes:
    assert Path(item['image_path']).exists()

W,H=A4
INK=HexColor('#29281F')
RED=HexColor('#9F4E3B')
BLUE=HexColor('#435E7D')
RULE=HexColor('#B9B3A1')
PAPER=HexColor('#FFFFFF')
c=canvas.Canvas(str(OUT),pagesize=A4)
c.setTitle('Historia på Begreppa - checklista')
c.setAuthor('')

def text(x,y,value,size=11,color=INK,bold=False,spacing=0):
    t=c.beginText(x,y)
    t.setFont('TypeBold' if bold else 'Type',size)
    t.setFillColor(color)
    t.setCharSpace(spacing)
    t.textOut(value)
    c.drawText(t)

def line(x1,y1,x2,y2,color=RULE,width=.55):
    c.setStrokeColor(color);c.setLineWidth(width);c.line(x1,y1,x2,y2)

rng=Random(39)
categories={}
for item in episodes:
    categories.setdefault(item['category'],[]).append(item)
groups=[]
for category_items in categories.values():
    category_pages=(len(category_items)+7)//8
    base,remainder=divmod(len(category_items),category_pages)
    offset=0
    for i in range(category_pages):
        count=base+(i<remainder)
        groups.append(category_items[offset:offset+count])
        offset+=count
    assert offset==len(category_items)
page_count=len(groups)
assert sum(map(len,groups))==len(episodes)
for page_number,group in enumerate(groups,1):
    category_title=group[0]['category']
    assert all(item['category']==category_title for item in group)
    c.setFillColor(PAPER)
    c.rect(0,0,W,H,stroke=0,fill=1)
    c.setStrokeColor(HexColor('#FFFFFF'));c.setLineWidth(.12)
    for _ in range(1200):
        x,y=rng.uniform(0,W),rng.uniform(0,H)
        c.line(x,y,x+rng.uniform(.2,1.5),y+rng.uniform(-.15,.15))

    # Keep both long edges clear for hole punching, including duplex printing.
    c.saveState()
    binding_margin=26*mm
    binding_scale=(W-2*binding_margin)/(555-40)
    c.translate(binding_margin-40*binding_scale,(1-binding_scale)*H/2)
    c.scale(binding_scale,binding_scale)
    
    text(40,797,'FILMLISTA / BEGREPPA',10.3,RED,spacing=.8)
    title_size=min(31,515/(.6*len(category_title)))
    if title_size>=26:
        text(40,746,category_title,title_size)
        subtitle_y=718
    else:
        title_lines=textwrap.wrap(category_title,width=33,break_long_words=False,break_on_hyphens=False)
        assert len(title_lines)==2
        for j,title_line in enumerate(title_lines):
            assert pdfmetrics.stringWidth(title_line,'Type',26)<=515
            text(40,758-j*31,title_line,26)
        subtitle_y=707
    text(40,subtitle_y,'Stryk de filmer du har sett.',11)
    line(40,694,555,694,RED,1.45)
    text(42,674,'SETT',9.3,RED,spacing=.8)
    text(88,674,'BILDOMSLAG',9.3,RED,spacing=.8)
    text(220,674,'TITEL',9.3,RED,spacing=.8)
    text(444,674,f"FILM {group[0]['number']:03}-{group[-1]['number']:03}",9.3,RED)

    top=660
    row_height=min(80,560/len(group))
    bottom=top-len(group)*row_height
    line(40,top,555,top,RED,.85)
    line(78,top,78,bottom,RED,.6)
    line(210,top,210,bottom,RED,.6)
    for index,item in enumerate(group):
        center=top-(index+.5)*row_height
        # The empty blue stamp is large enough for a pen cross.
        c.saveState();c.translate(57,center);c.rotate(rng.uniform(-1,1))
        c.setStrokeColor(BLUE);c.setLineWidth(1.1)
        c.roundRect(-10.5,-10.5,21,21,1.2,stroke=1,fill=0)
        c.restoreState()
        c.drawImage(item['image_path'],88,center-31.5,width=112,height=63)
        c.setStrokeColor(BLUE);c.setLineWidth(.5)
        c.rect(88,center-31.5,112,63,stroke=1,fill=0)
        title_lines=textwrap.wrap(item['title'],width=42,break_long_words=False,break_on_hyphens=False)
        assert len(title_lines)<=2
        for title_line in title_lines:
            assert pdfmetrics.stringWidth(title_line,'Type',13)<=331
        title_top=center+(12 if len(title_lines)==2 else 7)
        for j,title_line in enumerate(title_lines):
            text(220,title_top-j*16,title_line,13)
        meta_y=title_top-len(title_lines)*16-3
        category=item['category'].replace('Folkrörelser och framväxten av det svenska välfärdssamhället','Folkrörelser och välfärdssamhället')
        metadata=f"Film {item['number']:03} · {category}"
        assert pdfmetrics.stringWidth(metadata,'Type',9.4)<=331
        text(220,meta_y,metadata,9.4,RED)
        line(40,top-(index+1)*row_height,555,top-(index+1)*row_height)
        c.linkURL(item['url'],(88,center-31.5,200,center+31.5),relative=1,thickness=0)

    text(458,50,f'{page_number:02} / {page_count:02}',10)
    source_label='Bildomslag och titlar: Begreppa'
    text(40,19,source_label,8.2,BLUE)
    c.linkURL('https://app.begreppa.se/videos/historia',(40,17,260,29),relative=1,thickness=0)
    c.restoreState()
    c.showPage()
c.save()

# Verify every title, image and page number in the saved artifact.
r=PdfReader(OUT)
assert len(r.pages)==page_count==29
assert [len(p.images) for p in r.pages]==[len(g) for g in groups]
all_text='\n'.join(p.extract_text() for p in r.pages)
normalized=re.sub(r'\s+',' ',all_text)
assert 'NAMN' not in all_text and 'Sedda på sidan' not in all_text
assert 'Historia på Begreppa' not in all_text
for i,page in enumerate(r.pages,1):
    assert f'{i:02} / {page_count:02}' in page.extract_text()
    page_text=re.sub(r'\s+',' ',page.extract_text())
    assert groups[i-1][0]['category'] in page_text
for item in episodes:
    assert all_text.count(f"Film {item['number']:03} ·")==1
    assert item['title'] in normalized
print(OUT)
print(f'Verified: {page_count} A4 pages, {len(episodes)} unique films with covers, titles and checkboxes.')
