from zipfile import ZipFile,ZIP_DEFLATED
import re
from pathlib import Path
out='SEK_TECH_Final_Sunum_Paketi.zip'
with ZipFile(out,'w',ZIP_DEFLATED) as z:
 for f in ['final-sunum.pptx','final-sunum.pdf','final-sunum.md','demo-video.mp4','konusmaci-notlari.md','mert-raporlama.md','sunum-soru-cevap.md','prova-kontrol-listesi.md','sunum-onizleme.jpg','sunum-kalite-kontrol.md','rapor-api-14-aralik.json','rapor-dogrulama.md']:
  if f=='rapor-dogrulama.md':
   data=Path(f).read_text().replace('ekranlar/07.png','v2/oran.png')
   data=re.sub(r'\]\((\.\./[^)]+)\)',lambda m:'](https://github.com/Utkuuzun14/proje-yonetim-sistemi/blob/1df4c689d361b7cb08a4d9803d1fd404bcde3a8c/'+str(Path(m[1]).resolve().relative_to(Path('../..').resolve()))+')',data)
   z.writestr(f,data)
  else:z.write(f)
 for f in sorted(Path('v2').glob('*.png')):z.write(f)
with ZipFile(out) as z:
 assert z.testzip() is None
 for name in z.namelist():
  if name!='rapor-dogrulama.md':assert z.read(name)==Path(name).read_bytes()
  if name.endswith('.md'):
   for l in re.findall(r'\]\(([^)]+)\)',z.read(name).decode()):
    assert l.startswith('http') or l in z.namelist(),l
print(len(z.namelist()),'dosya',Path(out).stat().st_size,'bayt')
