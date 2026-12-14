const P=require('pptxgenjs'),fs=require('fs'),{execFileSync:run}=require('child_process'),qr=require('qrcode'),{PNG}=require('pngjs');
process.chdir(__dirname)
const p=new P(),a=require('./akis.json'),U='https://github.com/Utkuuzun14/proje-yonetim-sistemi',sha='921621f8085101d7328e41e0c3865c1a55bf7084',doc=U+'/blob/'+sha+'/',ci=U+'/actions/runs/49336819583',issue=n=>U+'/issues/'+n,pr=n=>U+'/pull/'+n;
const tests=[289,108,25],total=tests.reduce((u,v)=>u+v),cover=[97.17,89.55,100,98.1];
p.layout='LAYOUT_WIDE';p.title='SEK TECH • Proje Yönetim Platformu';p.author='SEK TECH | Mert Yanık';p.theme={headFontFace:'Arial',bodyFontFace:'Arial',lang:'tr-TR'};
const D='0B1220',N='111C2E',W='F8FAFC',M='94A3B8',B='3B82F6',C='22D3EE',G='10B981',O='F59E0B';
let s,n=0,y0=0,note='',outline=[],notes=[],imgs=[],boxes=[];
const time=u=>[Math.floor(u/60),u%60].map(x=>String(x).padStart(2,'0')).join(':')
function t(str,x,y,w,h,size=20,c=W,b=false,align='left',link){
let opts={x,y,w,h,margin:0,align,valign:'middle',fontFace:'Arial',bold:b,fontSize:size,color:c,paraSpaceAfter:0,paraSpaceBefore:0,lang:'tr-TR',objectName:str.slice(0,28),wrap:true}
if(link)opts.hyperlink=typeof link=='number'?{slide:link}:{url:link}
s.addText(str,opts);boxes.push([n,x,y,w,h,str])
}
function line(x,y,w,c=B,h=0,arrow=false){s.addShape(p.ShapeType.line,{x,y,w,h,line:{color:c,width:arrow?2.6:1.1,...(arrow?{endArrowType:'triangle'}:{})}})}
function img(k,x,y,w){let data=fs.readFileSync(k+'.png'),r=PNG.sync.read(data),h=w*r.height/r.width;s.addImage({data:'data:image/png;base64,'+data.toString('base64'),x,y,w,h,altText:k});boxes.push([n,x,y,w,h,'@'+k]);imgs.push([n,k]);return h}
function pg(label,title,foot='',url,back=D){
s=p.addSlide();n++;s.background={color:back}
t('SEK TECH',.56,.24,1.83,.35,16,C,true);t(label,2.5,.24,7.6,.35,16,M,true);t(String(n).padStart(2,'0'),11.88,.2,.88,.4,17,W,true,'right')
if(title)t(title,.54,.81,12.26,.72,34,W,true)
if(foot)t(foot,.56,6.86,12.25,.42,16,url?C:M,false,'left',url)
let name=title||label.trim().replace(/ +/g,' ')
outline.push('## '+n+'. '+name)
if(a[n-1]){
let [sec,who,msg,act,pass]=a[n-1],slot=time(y0)+'–'+time(y0+sec);y0+=sec
note='## '+n+'. '+who+' • '+slot+' ('+sec+' sn)\n\n'+msg+'\n\n**Uygulama ve vurgu** — '+act+'\n\n'+(n==10?'[Mert’in iki dakikalık metni](mert-raporlama.md)\n\n':'')+(pass?'**Geçiş** — '+pass:'')
notes.push(note);s.addNotes(note+(n===10?'\n'+fs.readFileSync('../mert-raporlama.md','utf8').split('## Soru')[0]:''))
}else s.addNotes('Soru-cevap eki • '+name+'\n'+foot)
}
function table(rows,widths,top=1.87,height=4.65,size=18){
let h=height/rows.length;
rows.forEach((r,i)=>{let x=.56;r.forEach((z,j)=>{let [str,link]=Array.isArray(z)?z:[z];t(str,x,top+h*i,widths[j]-.10,h-.03,i?size:16,i?(link?C:j?W:'B5E9F5'):M,!i||!j,'left',link);x+=widths[j]});line(.56,top+(i+1)*h,12.18,i?'30425C':B)})
}
function stat(val,label,x,y,w,c=C,sz=54){t(val,x,y,w,1.02,sz,c,true);t(label,x+.03,y+1.06,w-.04,.48,18,W,true)}
function node(text,x,y,w,h=1,c=N,size=20){s.addText(text,{x,y,w,h,shape:p.ShapeType.rect,fill:{color:c},fontFace:'Arial',fontSize:size,bold:true,color:W,align:'center',valign:'middle',margin:0,paraSpaceAfter:0});boxes.push([n,x,y,w,h,text])}
function flow(arr,y){let step=12.5/arr.length;arr.forEach((v,i)=>{node(v,.55+i*step,y,step-.43,1.02,i===1?'164486':N,19);if(i<arr.length-1)line(.55+(i+1)*step-.38,y+.5,.31,C,0,true)})}
function list(arr,x,y,w,step){arr.forEach(([h,b],i)=>{t(h,x,y+i*step,w,.38,20,C,true);t(b,x,y+i*step+.44,w,step-.53,18,W)})}
function graph(k,l,v,c,x,y,w,h,max){s.addChart(p.ChartType.bar,[{name:k,labels:l,values:v}],{x,y,w,h,barDir:'bar',barGrouping:'clustered',gapSizePct:55,showLegend:false,showValue:true,showCatName:false,showTitle:false,chartColors:c,catAxisLabelColor:W,catAxisLabelFontSize:16,catAxisLabelFontFace:'Arial',catAxisLineShow:false,catAxisMajorTickMark:'none',valAxisHidden:true,valAxisMinVal:0,valAxisMaxVal:max,valGridLine:{style:'none'},catAxisLabelPos:'low',dataLabelColor:W,dataLabelFormatCode:k=='Kapsam (%)'?'0.00':'0',dataLabelPosition:'outEnd',dataLabelFontBold:true,dataLabelFontSize:17});boxes.push([n,x,y,w,h,'@chart'])}
async function main(){
await qr.toFile('repo.png',U,{width:700,margin:4,errorCorrectionLevel:'M'})
pg('YAZILIM PROJE YÖNETİMİ                                           FİNAL SUNUMU','', '21 Aralık 2026')
t('SEK TECH',.5,1.27,5.04,1.02,58,C,true)
t('Proje Yönetim\nPlatformu',.51,2.43,5.03,1.78,49,W,true)
t('Planlamadan teslimata,\nekipler için bütünleşik\nproje yönetimi.',.56,4.75,4.94,1.39,23,W)
img('pano',5.6,1.92,7.25);t('Etkinlik Sitesi    /    Kanban panosu',5.6,5.92,7.2,.42,16,M)
pg('İHTİYAÇ','Bir işin son durumunu nereden öğreniriz?','Örnek senaryo    /    Etkinlik Sitesi projesinde bilet kontrolü')
t('Ekipteki sorun',.56,1.91,5.22,.45,20,M,true);t('SEK TECH’te karşılığı',6.72,1.91,6,.45,20,C,true)
;[['Görevler farklı listelerde','Kanban kartı işin durumunu gösterir.'],['İşin sahibi belirsiz','Kartta sorumlu ve son tarih görünür.'],['Kararlar mesajlarda kayboluyor','Yorumlar görevin yanında kalır.'],['Dosyalar farklı klasörlerde','Ekip dosyayı proje içinde paylaşır.'],['Gecikmeler geç fark ediliyor','Rapor, süresi geçen açık işleri sayar.']].forEach(([l,r],i)=>{let y=2.58+.79*i;t(l,.56,y,5.21,.6,20);line(5.82,y+.31,.56,C,0,true);t(r,6.72,y,6.11,.6,20,W,true)})
pg('ÜRÜN KAPSAMI','Beş modül aynı proje kaydını kullanıyor','Hedef kullanıcılar    /    Küçük ve orta ölçekli yazılım ekipleri')
flow(['Kullanıcı\nve rol','Proje\nve görev','Takvim\nve Gantt','Dosya\npaylaşımı','Raporlama\nve analiz'],1.96)
img('gorev',.58,3.23,2.64)
t('Bir bilet için QR kodu gerekiyor.',3.79,3.51,8.9,.63,28,C,true)
t('Yönetici işi Buğra’ya atar. Ekip tarihi takvimde görür, dosyayı projeye ekler ve görevdeki değişikliği rapordan izler.',3.8,4.4,8.46,1.48,22)
pg('EKİP','Yedi kişilik ekipte sorumluluk paylaşımı','Görev dağılımı ve ekip kayıtları',doc+'README.md')
table([['Ekip üyesi','Rol','Temel katkı'],['Hakan Koço','Proje yöneticisi','Takvim, kapsam ve sürüm kararları'],['Abdulkahhar Türkoğlu','Ürün sahibi','Gereksinimler, arayüz taslağı ve kabul'],['Ümit Efe Özkaleli','Arayüz geliştiricisi','Kanban, üyelik ve rapor ekranları'],['Mustafa Şahin','Sunucu geliştiricisi','REST API, yetkiler ve OpenAPI'],['Buğra Durmuş','Veritabanı ve DevOps','Şema, dağıtım ve geri yükleme'],['Utku Uzun','Test ve CI sorumlusu','Regresyon, tarayıcı testleri ve CI'],['Mert Yanık','Raporlama sorumlusu','Haftalık raporlar, tutanaklar ve sunum']],[3.53,3.64,5.15],1.73,4.83,18)
pg('TAKVİM     /     SPRINT 0–8','MVP gecikince teslim planı değişti','İlk yol haritası    /    5 Ekim–6 Aralık 2026, dokuz sprint',doc+'docs/yol-haritasi.pdf')
table([['Aşama','İlk hedef','Gerçekleşen adım veya yeni hedef'],['Sprint 0–2','5–25 Ekim','Gereksinimler, mimari ve altyapı'],['Sprint 4 • MVP','8 Kasım','22 Kasım v0.5 birleşmesi, 23 Kasım kabul'],['Sprint 6 • Kapsam','22 Kasım','29 Kasım özellik dondurma'],['Sürüm adayı','29 Kasım','9 Aralık v1.0-rc1'],['Sprint 8 • Final','7 Aralık','21 Aralık teslim hedefi']],[3.82,2.12,6.4],1.72,3.69,18)
line(.64,5.87,11.8,B)
;['14 Ara  /  Test geçti','15 Ara  /  Dondurma planı','16 Ara  /  Prova planı','21 Ara  /  Final hedefi'].forEach((u,i)=>t(u,.6+i*3.1,6,3.05,.48,16,i?O:G,true))
pg('PROJE YÖNETİMİ','Bir üyelik talebinin GitHub’daki yolculuğu','GitHub kaydı    /    #185 incelemesi, kontroller ve birleşme',pr(185))
flow(['Karar 16','Kart #179','PR #185','İnceleme','CI ve staging'],1.85)
table([['GitHub kaydı','Sorumlu','Doğrulanmış sonuç'],[['#179 • Görev',issue(179)],'Ümit Efe Özkaleli','Üyelik ekranı, kart kapalı'],[['#185 • İnceleme',pr(185)],'Utku Uzun','Onay, başarılı CI ve staging'],[['7d74cd8 • develop',U+'/commit/7d74cd8c6a554470f5cece6a620c97c3b691c4b7'],'14 Aralık','Ekip değişikliği develop dalına aldı']],[3.24,3.05,6.05],3.12,2.26,17)
t('Haftalık planı GitHub Projects’te izledik. Tamamlanma ölçütleri arasında ürün sahibinin kabulü de var. Manuel D2 kontrolü hâlâ açık.',.56,5.71,12.1,.87,19,W)
pg('MİMARİ','Erişim kararını sunucu veriyor','Sistem mimarisi ve veri akışı',doc+'docs/final/mimari-anlatimi.md')
flow(['Kullanıcı','React + TypeScript','Node.js + Express','PostgreSQL'],2.03)
;[['İşlem','Üye ekler ve görev atar.'],['İstemci','Form verisini REST isteğine dönüştürür.'],['API','JWT, rol ve proje üyeliğini denetler.'],['Kayıt','Üyelik ilişkisini ve görev geçmişini saklar.']].forEach(([h,b],i)=>{t(h,.56+i*3.12,3.4,2.84,.46,20,C,true);t(b,.56+i*3.12,3.97,2.8,1.38,18)})
t('OpenAPI istek biçimini tanımlar. Dosyalar diskte, dosya bilgileri PostgreSQL’de tutulur.',.57,5.68,12.04,.82,20,W)
pg('CANLI DEMO     /     01','Projeye kimlerin katılacağını yönetici seçer','Üyelik ekranı    /    #185, 14 Aralık',pr(185))
img('ekip',.55,1.93,7.45);img('uye',1.71,4.25,4.88)
list([['01   Projeyi aç','Yönetici hesabıyla giriş yap ve bir prova projesi oluştur.'],['02   Üyeyi seç','Üye ekle ile kişiyi seç. Yeni isim proje listesinde görünür.'],['03   Erişimi kaldır','Çıkar işlemi proje üyeliğini sonlandırır.'] ],8.39,1.93,4.35,1.55)
pg('CANLI DEMO     /     02','Görev kartı ile zaman çizelgesi aynı işi izler','Gantt salt okunur. Tarihleri görev formundan değiştiriyoruz.')
img('pano',.54,1.9,7.72);img('takvim',8.52,1.9,4.28);img('zaman',8.52,3.78,4.28)
t('Görevi ata, kartı taşı ve yorumu ekle.',.56,6.05,7.7,.51,20,C,true);t('Takvim ve Gantt',8.52,5.67,4.34,.47,20,C,true);t('Durum geçmişi her geçişi saklar.',8.52,6.18,4.4,.39,16,M)
pg('CANLI DEMO     /     03','On görevden dördü tamamlandı, üçü gecikti','Etkinlik Sitesi    /    #159 demo verisi    •    8–14 Aralık 2026    •    Ekip performansı ölçümü değildir.')
;[['10','görev'],['4','tamamlanan'],['%40','ilerleme'],['3','geciken']].forEach(([v,l],i)=>stat(v,l,.56+3.1*i,1.67,3,i===3?O:i===2?G:C))
img('kisi',.56,3.69,6.77);img('dosya',7.68,3.69,5.06)
t('Utku ve Buğra ikişer iş bitirdi. Geciken görev sayıları iki ve bir.',.56,6.13,6.81,.57,16,W)
t('Ekip PDF’yi projede paylaşır. Son yedi günde üç görev açıldı, üçü tamamlandı.',7.68,4.92,5.02,1.34,20,W)
pg('KALİTE     /     14 ARALIK 2026','Çalıştırılan tüm otomatik testler geçti','CI 49336819583    /    develop 921621f    /    14 Aralık 2026',ci)
stat(total+' / '+total,'başarılı otomatik test',.54,2.08,4.82,G,64)
stat('%'+cover[3].toString().replace('.',','),'sunucu satır kapsamı',.54,4.06,4.78,C,52)
graph('Başarılı testler',['Chromium E2E','İstemci','Sunucu'],tests.slice().reverse(),[C,B,G],5.42,1.89,7.3,3.54,360)
t('Yedi planlı test toplamın dışında. Firefox’ta üye ekleme adımının manuel tekrarı bekliyor.',.55,5.9,12.2,.78,19,O)
pg('GÜVENLİK VE DAĞITIM','Yetki kontrolü her istekte tekrarlanır','Staging dağıtımı ve geri yükleme kontrolü    /    14 Aralık',U+'/actions/runs/49336819791')
flow(['Giriş','İstek','Proje erişimi','Dosya erişimi'],1.82)
;['bcrypt ve deneme sınırı','JWT ve girdi kontrolü','Rol ve üyelik denetimi','İndirme izni kontrolü'].forEach((v,i)=>t(v,.55+i*3.125,2.98,2.82,.79,17,W,true,'center'))
t('Dağıtım ve geri dönüş',.55,4.01,9,.51,23,C,true)
flow(['CI kontrolleri','Docker Compose','Staging','Geri yükleme\nprovası'],4.75)
t('Ekip React Router’ı 7.18.5’e güncelledi. Canlı demo için yerel kurulum ve MP4 hazır.',.56,6,12.1,.55,18)
pg('RİSK VE DEĞİŞİKLİK','Kapsamı dondurduk, üyelik için istisna açtık','9 Aralık    /    Karar 16’nın GitHub kaydı',issue(168)+'#issuecomment-7553547708')
table([['Risk','Karar','Uygulama','14 Aralık durumu'],['Eksik üyelik akışı','Karar 16 ile sınırlı istisna',['#185 • Ekle ve çıkar',pr(185)],'Birleşti'],['Yönlendirme açığı','Sürüm yükseltme',['#188 • 7.18.5',pr(188)],'CI ve staging geçti'],['Demo kesintisi','Yerel oynatma',['#187 • MP4',pr(187)],'2 dk 25 sn kayıt hazır'],['Kabulde eksik adım','D2’yi tekrar çalıştır',['#181 • Firefox',issue(181)],'Manuel teyit açık']],[3.02,3.25,3.14,2.92],1.85,4.12,18)
t('Ekibin ilk kararı 29 Kasım’da yeni özellikleri durdurmaktı. İstisna mevcut üyelik API’sini kullandı.',.56,6.12,12.1,.59,17,M)
pg('TESLİM','Sürüm adayı hazır, nihai onay bekliyor','Sürüm kararı ve prova kayıtları    /    #75',issue(75))
;[['5','ürün modülü'],['9','sprint (0–8)'],['10','haftalık rapor']].forEach(([v,l],i)=>stat(v,l,.6+4.1*i,1.82,3.88))
table([['Teslim alanı','Ekip çıktıları'],['Çalışan ürün','Uygulama, OpenAPI sözleşmesi, mimari ve kullanım kılavuzu'],['Proje kayıtları','Haftalık raporlar 1–10, karar tutanakları ve test raporları'],['Sunum','Düzenlenebilir sunum, PDF, konuşmacı notları ve MP4']],[3.54,8.75],3.63,2.4,18)
t('9 Aralık’ta v1.0-rc1 çıktı. Nihai v1.0 etiketi ve prova kayıtları bekleniyor.',.56,6.16,12.1,.5,18,O)
pg('CANLI DEMO VE SORULAR','', 'Çevrimdışı video    /    ZIP’i açın ve aynı klasördeki demo-video.mp4 dosyasını oynatın.')
t('SEK TECH',.5,1.1,5.28,.98,54,C,true);t('Planladık.\nGeliştirdik.\nTest ettik.',.51,2.2,5.35,2.73,47,W,true)
img('oran',5.86,1.64,6.87);img('repo',5.88,4.15,1.92)
t('Canlı demo ve sorular',8.09,4.2,4.76,.62,25,W,true);t('GitHub deposunu aç',8.1,4.98,4.57,.44,18,C,true,'left',U);t('Herkese açık depo',8.1,5.54,4.56,.42,16,M)
t('Yerel MP4’ü aç',.56,5.67,2.37,.52,19,C,true,'left','demo-video.mp4');t('Ekler dizini',3.11,5.67,2.26,.52,19,C,true,'left',26)
function extra(title,foot,url){pg('TEKNİK EKLER     /     '+String(n-14).padStart(2,'0')+'                         SORU–CEVAP',title,foot,url);if(n!=26)t('Dizin',10.19,.23,1.29,.37,16,C,true,'right',26)}
extra('Veri modeli • Sekiz ilişkili tablo','PostgreSQL şeması    /    Temel ilişkiler, ok yönünde birden çoğa',doc+'database/init.sql')
node('roles',.55,1.89,3.74);node('users',4.72,1.89,3.74,1,'164486');node('project_members',8.88,1.89,3.74);line(4.33,2.4,.36,C,0,true);line(8.5,2.4,.35,C,0,true);line(2.4,3.23,0,'3B82F6',.36);line(2.4,3.23,8.3,'3B82F6');s.addShape(p.ShapeType.line,{x:10.70,y:2.94,w:0,h:.29,line:{color:B,width:2,beginArrowType:'triangle'}})
node('projects',.55,3.61,3.74);node('tasks',4.72,3.61,3.74);line(4.33,4.12,.36,C,0,true)
node('files',.55,5.31,3.74);node('comments',4.72,5.31,3.74);node('task_status_history',8.88,5.31,3.74)
line(2.4,4.67,0,C,.6,true);line(6.55,4.67,0,C,.6,true);line(8.5,4.18,2.13,C,1.08,true)
t('Üyelik tablosu kullanıcıyla projeyi eşler. Dosyanın görev bağlantısı isteğe bağlıdır.',8.9,3.38,3.79,1.23,16)
extra('API • Bir görev için hangi istekler yapılır?','OpenAPI sözleşmesi    /    Seçili uç noktalar',doc+'server/src/docs/openapi.yaml')
table([['Yöntem','Yol','İşlem'],['POST','/api/auth/login','Oturum aç'],['POST','/api/projects/{id}/members','Üye ekle'],['POST','/api/projects/{id}/tasks','Görev oluştur'],['GET','/api/tasks/{id}/history','Durum geçmişini oku'],['GET','/api/files/{id}/download','Dosyayı indir'],['GET','/api/projects/{id}/reports/progress','Proje ve üye özetini al'],['GET','/api/projects/{id}/reports/range','Tarih aralığını sorgula']],[1.92,6.21,4.17],1.78,4.78,18)
extra('Gereksinimden doğrulama kanıtına','SRS v1.1    /    Seçili gereksinimler ve kontrol yöntemleri',doc+'docs/SEK_TECH_SRS_v1.1.md')
table([['SRS','Ürün davranışı','Kanıt veya kontrol'],['FR-03, 05','Rol ve proje üyeliği','Üyelik E2E geçti. Manuel D2 açık.'],['FR-07, 08, 10','Kanban ve durum geçmişi','Kartı taşı, geçmişte geçişi kontrol et.'],['FR-11, 12','Takvim ve Gantt','Görev tarihlerini iki görünümde karşılaştır.'],['FR-13, 14','Dosya yükleme ve erişim','Yükleme, indirme ve yetkisiz erişim testi'],['FR-16, 17','Proje ve kişi oranları','10 görev, 4 bitiş, iki kişide 2/5'],['FR-18, 19','Trend ve dışa aktarım','Tam kapsam için kabul iddiası yok.']],[2.3,4.43,5.63],1.78,4.85,17)
extra('Kapsam • Sunucu kodunun hangi kısmı çalıştı?','14 Aralık    /    Jest kapsam tablosu, CI 49336819583',ci)
graph('Kapsam (%)',['Satır','Fonksiyon','Dal','Komut'],cover.slice().reverse(),[G,C,B,'7EA8F7'],.46,1.92,7.62,4.34,132)
t('Ölçü birimi yüzde',.61,6.3,6.31,.37,16,M)
list([['Sunucu','289 test geçti. Yedi todo, başarılı testlere dahil değil.'],['İstemci','108 test, 11 dosya. Kod denetimi ve derleme geçti.'],['Chromium','25 uçtan uca test geçti. Firefox ayrı kontrol edilir.']],8.41,1.86,4.33,1.6)
extra('Sprint planı ve teslim kayıtları','MVP kabulü 23 Kasım. Ek hafta Rapor 10’da, Sprint 9 olarak sayılmadı.',pr(189))
table([['Sprint','Planlanan dönem','Çalışma alanı ve kayıt'],['0','5–11 Ekim','Proje başlangıcı ve gereksinimler • Rapor 1'],['1','12–18 Ekim','Sistem tasarımı ve gereksinim belgesi • Rapor 2'],['2','19–25 Ekim','Arayüz tasarımı ve altyapı • Rapor 3'],['3','26 Ekim–1 Kasım','Rol ve proje yönetimi • Rapor 4'],['4','2–8 Kasım','Kanban ve MVP planı • 8 Kasım demosu teyitsiz'],['5','9–15 Kasım','Takvim, Gantt ve dosyalar • Rapor 6'],['6','16–22 Kasım','Toparlanma haftası ve v0.5 birleşmesi • Rapor 7'],['7','23–29 Kasım','Raporlama ve özellik dondurma • Rapor 8'],['8','30 Kasım–6 Aralık','Stabilizasyon ve teslim hazırlığı • Rapor 9']],[1.55,3.42,7.35],1.71,4.99,16)
extra('Ekip katkıları • Kayda doğrudan erişim','Kaynaklar    /    README ekip tablosu ve bağlantılı GitHub kayıtları',doc+'README.md')
table([['Ekip üyesi','Katkı','GitHub kaydı'],['Hakan Koço','Kapsam istisnası ve sürüm kararı',['#168 • Karar 16',issue(168)]],['Abdulkahhar Türkoğlu','Kabul senaryoları ve demo akışı',['#172 • UAT',pr(172)]],['Ümit Efe Özkaleli','Projeye üye ekleme ve çıkarma',['#185 • Arayüz',pr(185)]],['Mustafa Şahin','Katmanlar ve API anlatımı',['#174 • Mimari',pr(174)]],['Buğra Durmuş','Görev geçmişinde kişi adları',['#182 • Düzeltme',pr(182)]],['Utku Uzun','Entegre koşu ve test raporu',['#186 • Rapor',pr(186)]],['Mert Yanık','Haftalık ekler ve sunum',['#178 • Teslim',pr(178)]]],[3.82,5.33,3.17],1.77,4.8,18)
extra('Risk kaydı • Hangi durumda ne yapacağız?','Canlı demo kesilirse yerel kayda geçin. 01:45 rapor ekranını açar.',pr(187))
table([['Tetikleyici','İlk işlem','Kontrol noktası'],['Yeni özellik isteği','Kapsam kararını kaydet','İstisna için #168 örneği'],['Güvenlik uyarısı','Paketi ve sürümü doğrula','Yama #188 ve entegre CI'],['Üye ekleme başarısız','Tarayıcı ve adımı kaydet','Manuel D2 • #181'],['Demo kesintisi','Yerel MP4’e geç','00:25 üye, 00:55 pano'],['Veri kaybı','Geri yükleme prosedürünü izle','Staging provası #162'],['Etiket kararı açık','Aday sürümü belirt','#75 teyidi olmadan v1.0 deme']],[3.62,4.44,4.27],1.83,4.73,17)
extra('Sınırlar • Rakamları nasıl yorumlamalıyız?','Örnek proje    /    Etkinlik Sitesi, 14 Aralık’ta kurulan #159 verisi',pr(159))
img('tarih',.55,2.18,7.22)
t('8–14 Aralık’ta üç görev bitti. Dördüncü görev 3 Aralık’ta tamamlandığı için bu aralığın dışında.',.56,5.21,7.13,1.02,19)
list([['Gantt','Çizelge salt okunur. Tarihler görev formunda düzenlenir.'],['Kişi yüzdesi','Görev sayısı eforu veya işin zorluğunu ölçmez.'],['GitHub kayıtları','Raporlar ekip teslimlerini izler. Demo oranı bu kartların kapanış oranı değildir.']],8.21,1.84,4.55,1.63)
extra('Kullanıcı kabulü • Manuel D2 hâlâ açık','Manuel kontrol ve tarayıcı takibi    /    #181',issue(181))
table([['Tarih','Kanıt','Sonuç'],['23 Kasım','MVP kullanıcı kabulü','7/7 senaryo geçti.'],['5 Aralık','Rapor UAT, R-01–R-07','7/7 senaryo geçti.'],['9 Aralık','Firefox 142.0.1','İlk kontrol kaydı #172’ye eklendi.'],['14 Aralık','Chromium E2E','Üye ekleme testi geçti.'],['Bekleyen','Firefox D2 tekrarı','Üye ekleme adımında manuel teyit gerekiyor.']],[2.33,4.26,5.77],1.85,4.48,18)
extra('Kurulum • Sunum bilgisayarında üç seçenek','Kurulum ve demo yönergesi    /    README',doc+'README.md')
list([['01    Docker Compose','README’deki ortam ayarlarını yapın. Depo kökünde docker compose up --build çalıştırın. Sağlık kontrolünü ve örnek proje erişimini doğrulayın.'],['02    Docker olmadan yerel demo','Node.js ve PostgreSQL ile scripts/yedek-demo.ps1 yönergesini izleyin. Örnek veriyi yalnızca ayrı bir prova veritabanına kurun.'],['03    Bağlantısız gösterim','ZIP’i tamamen açın. demo-video.mp4 dosyasını yerel oynatıcıda başlatın. Raporlar için 01:45’e atlayın. PDF aynı klasörde.']],.59,1.92,11.89,1.51)
extra('Kaynaklar ve soru-cevap dizini','Ana sunumun kapanışına dön',15)
let index=['Veritabanı','API','Gereksinimler','Test kapsamı','Sprintler','Ekip','Risk kaydı','Sınırlar','Kabul','Kurulum']
index.forEach((v,i)=>t((16+i)+'   '+v,.58+Math.floor(i/5)*3.93,1.91+i%5*.89,3.85,.62,19,C,true,'left',16+i))
;[['Yol haritası',doc+'docs/yol-haritasi.pdf'],['Kaynak kod ve README',U],['CI ve test günlükleri',ci],['Sunum • #178',pr(178)],['Rapor 10 • #189',pr(189)]].forEach(([v,u],i)=>t(v,8.76,1.91+i*.89,4,.62,19,W,true,'left',u))
if(y0!==600)throw Error(y0)
fs.writeFileSync('../konusmaci-notlari.md','# SEK TECH • 10 dakikalık prova akışı\n\nKonuşmacı dağılımı öneridir. İlk prova hedefi 16 Aralık 2026. Yedekler 16–26 soru-cevap içindir. [Teknik sorular](sunum-soru-cevap.md) · [Prova listesi](prova-kontrol-listesi.md)\n\n'+notes.join('\n\n').trimEnd()+'\n')
fs.writeFileSync('../final-sunum.md','# SEK TECH • Proje Yönetim Platformu V2\n\n21 Aralık 2026 • Yazılım Proje Yönetimi • Mert Yanık\n\n[PowerPoint](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Demo](demo-video.mp4) · [Konuşmacılar](konusmaci-notlari.md) · [Mert](mert-raporlama.md) · [Kontrol](sunum-kalite-kontrol.md)\n\n'+outline.map((v,i)=>v+'\n\n'+boxes.filter(b=>b[0]==i+1&&!b[5].startsWith('@')).slice(3).map(b=>b[5].replaceAll('\n',' ')).filter(x=>!v.endsWith(x)&&x!='Dizin').map(x=>'- '+x).join('\n')).join('\n\n')+'\n')
fs.writeFileSync('kontrol.json',JSON.stringify({boxes,imgs}))
await p.writeFile({fileName:'../final-sunum.pptx',compression:true})
}
main()
