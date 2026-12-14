"""Çalışma dizini docs/final. Python bağımlılığı PyMuPDF."""
from pathlib import Path
from zipfile import ZipFile
import re, itertools, json, fitz, xml.etree.ElementTree as E
d=fitz.open('final-sunum.pdf')
z=ZipFile('final-sunum.pptx')
assert len(d)==26 and z.testzip() is None
assert sum(r[0] for r in json.load(open('v2/akis.json')))==600
assert len([p for p in z.namelist() if re.match(r'ppt/charts/chart\d+.xml$',p)])==2
assert Path('demo-video.mp4').is_file()
assert 'Target="demo-video.mp4"' in z.read('ppt/slides/_rels/slide15.xml.rels').decode()
clean=lambda s:re.sub(r'\s+','',s)
for n,p in enumerate(d,1):
 tree=E.fromstring(z.read(f'ppt/slides/slide{n}.xml'))
 assert len(tree.findall('.//{*}sp'))>=4
 for a in tree.findall('.//{*}t'):
  assert clean(a.text) in clean(p.get_text()), (n,a.text)
 for b in p.get_text('blocks'):assert p.rect.contains(fitz.Rect(b[:4])),(n,b)
 for link in p.get_links():
  if link.get('file'):assert Path(link['file']).is_file()
b=json.load(open('v2/kontrol.json'))['boxes']
for (n,x,y,w,h,v),(m,X,Y,W,H,V) in itertools.combinations(b,2):
 assert n!=m or min(x+w,X+W)-max(x,X)<.001 or min(y+h,Y+H)-max(y,Y)<.001,(n,v,V)
for f in ['final-sunum','konusmaci-notlari','mert-raporlama','sunum-soru-cevap','sunum-kalite-kontrol','prova-kontrol-listesi']:
 for link in re.findall(r'\]\(([^)]+)\)',Path(f+'.md').read_text()):
  if not link.startswith('http'):assert Path(link).is_file(),link
print('26 sayfa, 600 saniye, 2 grafik. PPTX/PDF metinleri ve bağlantı hedefleri kontrol edildi.')
