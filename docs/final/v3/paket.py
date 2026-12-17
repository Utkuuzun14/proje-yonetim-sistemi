import fitz,json,itertools,subprocess,zipfile,xml.etree.ElementTree as ET
from pathlib import Path
d=fitz.open('final-sunum.pdf')
z=zipfile.ZipFile('final-sunum.pptx')
a=json.load(open('v3/akis.json'))
assert len(d)==len(a)==26 and sum(row[0] for row in a)==600
for (n,x,y,w,h,v),(m,X,Y,W,H,V) in itertools.combinations(json.load(open('v3/kontrol.json'))['boxes'],2):
    assert n!=m or min(x+w,X+W)-max(x,X)<.001 or min(y+h,Y+H)-max(y,Y)<.001,(n,v,V)
def flat(s):
    return ''.join(s.split())
for i,p in enumerate(d,1):
    for b in p.get_text('blocks'):
        assert p.rect.contains(fitz.Rect(b[:4])),(i,b[:4])
    for t in ET.fromstring(z.read(f'ppt/slides/slide{i}.xml')).findall('.//{*}t'):
        assert flat(t.text or '') in flat(p.get_text()),(i,t.text)
files='final-sunum.pptx final-sunum.pdf final-sunum.md ekip-dagilimi.md konusmaci-notlari.md mert-raporlama.md prova-kontrol-listesi.md sunum-onizleme.jpg sunum-kalite-kontrol.md rapor-api-14-aralik.json demo-video.mp4'.split()
for i,key in enumerate('giris proje uye kanban takvim gantt dosya rapor'.split(),15):
    f='v3/'+key+'.mp4'
    g='v3/'+key+'.png'
    assert z.read(f'ppt/media/media-{i}-1.mp4')==Path(f).read_bytes()
    assert z.read(f'ppt/media/image-{i}-3.png')==Path(g).read_bytes()
    assert f in z.read(f'ppt/slides/_rels/slide{i}.xml.rels').decode()
    assert any(l.get('file')==f for l in d[i-1].get_links())
    assert 10<=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))<=20
    subprocess.run(['ffmpeg','-v','error','-xerror','-i',f,'-f','null','-'],check=True)
    files.extend([f,g])
name='SEK_TECH_Final_Sunum_Paketi.zip'
with zipfile.ZipFile(name,'w',zipfile.ZIP_DEFLATED) as out:
    for f in files:
        out.write(f)
assert zipfile.ZipFile(name).testzip() is None
print('OK',len(files))
