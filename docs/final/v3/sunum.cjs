const P=require('pptxgenjs'),fs=require('fs'),{execFileSync:run}=require('child_process'),qr=require('qrcode'),{PNG}=require('pngjs');
process.chdir(__dirname)
const p=new P(),a=require('./akis.json'),U='https://github.com/Utkuuzun14/proje-yonetim-sistemi',sha='bff95054c223fe3f32ad49b094711f4ba143a5f0',doc=U+'/blob/'+sha+'/',ci=U+'/actions/runs/50067217081',issue=n=>U+'/issues/'+n,pr=n=>U+'/pull/'+n;
const tests=[289,108,25],total=tests.reduce((u,v)=>u+v),cover=[97.17,89.55,100,98.1];
p.layout='LAYOUT_WIDE';p.title='SEK TECH • Proje Yönetim Platformu';p.author='SEK TECH';p.theme={headFontFace:'Arial',bodyFontFace:'Arial',lang:'tr-TR'};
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


outline.push('## '+n+'. '+name+'\n\n'+a[n-1][2]+(foot?'\n\n'+(url?'['+foot+']('+url+')':foot):''))
let [sec,who,msg]=a[n-1],slot=time(y0)+'–'+time(y0+sec);y0+=sec
notes.push('## '+n+'. '+who+' • '+slot+'\n\n'+msg)
s.addNotes(slot+' • '+msg)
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

pg('YAZILIM PROJE YÖNETİMİ                                           FİNAL SUNUMU','', '21 Aralık 2026')
t('SEK TECH',.5,1.27,5.04,1.02,58,C,true)
t('Proje Yönetim\nPlatformu',.51,2.43,5.03,1.78,49,W,true)
t('Planlamadan teslimata,\nekipler için bütünleşik\nproje yönetimi.',.56,4.75,4.94,1.39,23,W)
img('../v2/pano',5.6,1.92,7.25);t('Etkinlik Sitesi    /    Kanban panosu',5.6,5.92,7.2,.42,16,M)

pg('01    GİRİŞ','SEK TECH ekibi ve görev dağılımı','Proje Yol Haritası ve Görev Dağılımı Raporu    /    s. 5–6, Şekil 2 ve Bölüm 3.1',doc+'docs/yol-haritasi.pdf')
img('yol',.55,2.57,5.12)
;[['Hakan Koço','Proje yöneticisi','Plan, kapasite ve riskler'],['Abdulkahhar Türkoğlu','Müşteri temsilcisi','Gereksinim ve kabul'],['Mert Yanık','Raporlama sorumlusu','Raporlar ve kılavuz'],['Ümit Efe Özkaleli','Frontend geliştiricisi','Ekranlar ve API bağlantısı'],['Mustafa Şahin','Backend geliştiricisi','REST API ve yetkiler'],['Buğra Durmuş','Veritabanı yöneticisi','Şema ve dağıtım'],['Utku Uzun','Test uzmanı','Otomasyon ve CI']].forEach(([k,r,o],i)=>{let y=1.76+.71*i;t(k,5.95,y,2.89,.61,17,C,true);t(r+'\n'+o,9,y,3.86,.61,16);line(5.95,y+.64,6.8,'30425C')})
pg('01    GİRİŞ','Bir işin son durumunu nereden öğreniriz?','SEK TECH, yazılım ekiplerinin görevleri, belgeleri ve ilerlemeyi tek projede izlediği bir web uygulamasıdır.')
t('Ekipteki sorun',.56,1.91,5.22,.45,20,M,true);t('SEK TECH’te karşılığı',6.72,1.91,6,.45,20,C,true)
;[['Görevler farklı listelerde','Kanban kartı işin durumunu gösterir.'],['İşin sahibi belirsiz','Kartta sorumlu ve son tarih görünür.'],['Kararlar mesajlarda kayboluyor','Yorumlar görevin yanında kalır.'],['Dosyalar farklı klasörlerde','Ekip dosyayı proje içinde paylaşır.'],['Gecikmeler geç fark ediliyor','Rapor, süresi geçen açık işleri sayar.']].forEach(([l,r],i)=>{let y=2.58+.79*i;t(l,.56,y,5.21,.6,20);line(5.82,y+.31,.56,C,0,true);t(r,6.72,y,6.11,.6,20,W,true)})

pg('02    PROJE YÖNETİMİ     /     SPRINT 0–8','MVP gecikince teslim planı değişti','İlk yol haritası    /    5 Ekim–6 Aralık 2026, dokuz sprint',doc+'docs/yol-haritasi.pdf')
table([['Aşama','İlk hedef','Gerçekleşen adım veya yeni hedef'],['Sprint 0–2','5–25 Ekim','Gereksinimler, mimari ve altyapı'],['Sprint 4 • MVP','8 Kasım','22 Kasım v0.5 birleşmesi, 23 Kasım kabul'],['Sprint 6 • Kapsam','22 Kasım','29 Kasım özellik dondurma'],['Sürüm adayı','29 Kasım','9 Aralık v1.0-rc1'],['Sprint 8 • Final','7 Aralık','21 Aralık teslim hedefi']],[3.82,2.12,6.4],1.72,3.69,18)
line(.64,5.87,11.8,B)

;['14 Ara  /  Üyelik','15 Ara  /  D2 geçti','17 Ara  /  CI geçti','21 Ara  /  Final hedefi'].forEach((v,i)=>t(v,.6+i*3.1,6,3,.5,17,i===3?O:G,true))
pg('02    PROJE YÖNETİMİ','Üyelik kartı incelemeden nasıl geçti?','GitHub CLI    /    Projects panosundan seçili işler ve PR inceleme kaydı',pr(185))
flow(['Kart #179','Dal ve PR #185','İnceleme ve CI','develop'],1.83)
t('GitHub Projects',.56,3.12,6,.42,19,C,true);t('Pull request',7.26,3.12,5,.42,19,C,true)
img('board',.56,3.76,6.32);img('pr',7.26,3.76,5.4)
t('Haftalık kontrolde sorumluyu, bekleyen incelemeyi ve sonraki adımı panoyla karşılaştırdık.',.56,5.98,12.1,.66,19)
pg('02    PROJE YÖNETİMİ','Üyelik ekranı için kapsam istisnası','Karar 16    /    9 Aralık 2026, GitHub #168',issue(168)+'#issuecomment-7553547708')
list([['29 Kasım  /  Karar 15','Ekip yeni özellikleri durdurdu. Eksik üyelik ekranı canlı demoyu riske attı.'],['9 Aralık  /  Karar 16','Mevcut API ile üye ekleme ve çıkarma için sınırlı bir istisna açtık.'],['14–15 Aralık  /  Doğrulama','Ekip #185’i birleştirdi. D2 kontrolü iki tarayıcıda da geçti.']],.55,1.85,5.84,1.62)
img('karar',6.69,2.05,6.05)
t('Diğer riskler',6.69,4.77,5.8,.45,20,O,true)
t('Güvenlik açığı için React Router 7.18.5’e geçtik. Demo kesintisine karşı videoları yerel pakete ekledik.',6.69,5.31,5.94,1.25,18)
pg('02    PROJE YÖNETİMİ     /     GEREKSİNİMLER','Bir kullanıcı ihtiyacını nasıl sınadık?','SRS v1.1    /    Seçili işlevsel gereksinimler',doc+'docs/SEK_TECH_SRS_v1.1.md')
table([['SRS','Müşteri beklentisi','Kabul kontrolü'],['FR-03, 05','Yönetici ekibini kurabilsin.','Üyeyi ekle, listede gör ve çıkar.'],['FR-07, 08','Durum değişikliği izlenebilsin.','Kartı taşı ve geçmiş kaydını aç.'],['FR-13, 14','Dosyaya yalnız yetkililer erişsin.','Üye ve üye olmayan hesapla indir.'],['FR-16, 17','Gecikmeler görünür olsun.','İki kişinin gecikme sayılarını topla ve proje toplamıyla karşılaştır.']],[2.16,4.73,5.47],1.85,4.46,19)
pg('02    PROJE YÖNETİMİ     /     UAT','Üyelik senaryosu iki tarayıcıda da geçti','Manuel D2 sonucu    /    15 Aralık, develop 921621f',issue(181))
flow(['Proje aç','Üye ekle','Görev ata','Erişimi kontrol et'],1.9)
table([['Kabul kaydı','Tarih','Sonuç'],['MVP • M-01–07','23 Kasım','7 senaryo geçti.'],['Raporlar • R-01–07','5 Aralık','7 senaryo geçti.'],['D2 • Üyelik','15 Aralık','Chrome 158 ve Firefox 142.0.1 geçti.']],[3.95,2.53,5.84],3.37,2.91,19)
pg('03    BACKEND     /     MİMARİ','Erişim kararını sunucu veriyor','Sistem mimarisi ve veri akışı',doc+'docs/final/mimari-anlatimi.md')
flow(['Kullanıcı','React + TypeScript','Node.js + Express','PostgreSQL'],2.03)
;[['İşlem','Üye ekler ve görev atar.'],['İstemci','Form verisini REST isteğine dönüştürür.'],['API','JWT, rol ve proje üyeliğini denetler.'],['Kayıt','Üyelik ilişkisini ve görev geçmişini saklar.']].forEach(([h,b],i)=>{t(h,.56+i*3.12,3.4,2.84,.46,20,C,true);t(b,.56+i*3.12,3.97,2.8,1.38,18)})
t('OpenAPI istek biçimini tanımlar. Dosyalar diskte, dosya bilgileri PostgreSQL’de tutulur.',.57,5.68,12.04,.82,20,W)

pg('03    BACKEND     /     REST API','Oturum ve işlem yetkisi ayrı denetlenir','REST uçları ve erişim kuralları    /    OpenAPI',doc+'server/src/docs/openapi.yaml')
table([['Yöntem','Uç nokta','İşlem'],['POST','/api/auth/login','Parolayı doğrula, JWT üret.'],['POST','/api/projects/{id}/members','Yönetici yetkisini kontrol et.'],['POST','/api/projects/{id}/tasks','Proje erişimini ve atamayı doğrula.'],['GET','/api/tasks/{id}/history','Yetkili kullanıcıya geçmişi döndür.'],['GET','/api/files/{id}/download','Dosyanın proje erişimini kontrol et.']],[1.86,5.28,5.18],1.71,3.89,18)
t('Sunucu önce JWT imzasını ve süresini, ardından rolü ve ilgili proje üyeliğini denetler.',.57,5.95,12.05,.65,20,C)
pg('03    BACKEND     /     OPENAPI','Swagger’da tarih aralığı sorgusu','Gerçek API kaydı    /    Etkinlik Sitesi, 8–14 Aralık 2026',U+'/blob/aafc0375594afa91546dd3368f81351d964f80d3/docs/final/rapor-api-14-aralik.json')
img('swagger2',.58,1.68,12.09)
t('GET  /api/projects/3/reports/range?from=2026-12-08&to=2026-12-14',.58,3.65,12,.65,21,C,true)
t('HTTP 200',.58,4.53,2.7,.58,22,G,true)
t('{"data": {"from": "2026-12-08", "to": "2026-12-14", "created": 3, "completed": 3}}',.58,5.17,12.09,.63,19)
t('İki tarih de aralığa dahil. Başlangıç bitişten sonraysa API, HTTP 400 döndürür.',.58,6.04,12.1,.51,18,M)
pg('03    BACKEND     /     VERİ MODELİ','Sekiz tablonun merkezinde proje ve görev var','PostgreSQL    /    Seçili ilişkiler, ok yönünde birden çoğa',doc+'database/init.sql')
node('roles',.55,1.89,3.74);node('users',4.72,1.89,3.74,1,'164486');node('project_members',8.88,1.89,3.74);line(4.33,2.4,.36,C,0,true);line(8.5,2.4,.35,C,0,true);line(2.4,3.23,0,'3B82F6',.36);line(2.4,3.23,8.3,'3B82F6');s.addShape(p.ShapeType.line,{x:10.70,y:2.94,w:0,h:.29,line:{color:B,width:2,beginArrowType:'triangle'}})
node('projects',.55,3.61,3.74);node('tasks',4.72,3.61,3.74);line(4.33,4.12,.36,C,0,true)
node('files',.55,5.31,3.74);node('comments',4.72,5.31,3.74);node('task_status_history',8.88,5.31,3.74)
line(2.4,4.67,0,C,.6,true);line(6.55,4.67,0,C,.6,true);line(8.5,4.18,2.13,C,1.08,true)
t('Üyelik tablosu kullanıcıyla projeyi eşler. Dosyanın görev bağlantısı isteğe bağlıdır.',8.9,3.38,3.79,1.23,16)

pg('03    BACKEND     /     POSTGRESQL','Şemayı dört adımda geliştirdik','Sıralı SQL dosyaları    /    database/migrations',doc+'database/migrations/README.md')
table([['Sıra','Değişiklik','Etkisi'],['001','Başlangıç şeması','Sekiz tablo ve yabancı anahtarlar'],['002','Görev türü ve tarih kısıtı','Task, Bug ve Feature ayrımı'],['003','files.task_id','Dosya isteğe bağlı olarak göreve bağlanır.'],['004','Raporlama indeksleri','Proje, durum, sorumlu ve tarih sorguları']],[1.65,4.26,6.41],1.82,3.74,19)
t('Durum ve geçmiş kaydını tek veritabanı işlemi içinde yazıyoruz. Adımlardan biri başarısız olursa iki değişiklik de geri alınır.',.55,5.81,12.1,.86,19,C)
pg('03    BACKEND     /     DAĞITIM','Yedeği geri yükleyerek sınadık','Staging çalışması    /    17 Aralık 2026',U+'/actions/runs/50067214421')
flow(['Docker Compose','İstemci','Express API','PostgreSQL'],1.87)
table([['Aşama','Uygulama'],['Kalıcı veri','pgdata veritabanını, uploads yüklenen dosyaları saklar.'],['Yedekleme','backup.sh ile veritabanı yedeği alırız.'],['Geri yükleme','restore.sh ile yedeği ayrı ortamda geri yükleriz.'],['Staging','Dağıtım ve geri yükleme kontrolü 17 Aralık’ta geçti.']],[3.32,8.95],3.32,3.15,18)
function video(k,title,h,body,caption,duration){
 pg('04    FRONTEND     /     '+String(n-13).padStart(2,'0'),title,'MP4   /   '+duration+' sn     •     '+caption+'     /     v3/'+k+'.mp4','v3/'+k+'.mp4')
 let w=7.05,x=5.77,y=1.79
 if(process.env.STATIC_PPT) s.addImage({path:k+".png",x,y,w,h:w/1.44}); else s.addMedia({type:'video',path:k+'.mp4',cover:'data:image/png;base64,'+fs.readFileSync(k+'.png').toString('base64'),x,y,w,h:w/1.44,objectName:k})
 boxes.push([n,x,y,w,w/1.44,'@'+k])
 t(h,.55,2,4.88,1.12,27,C,true)
 t(body,.55,3.22,4.76,2.42,21)
 t('Videoyu ayrı aç',.56,5.97,4.84,.5,18,W,true,'left','v3/'+k+'.mp4')
}
video('giris','Girişten sonra rol, görünür işlemleri belirler','React, TypeScript ve Vite','React ekranları oluşturur. TypeScript veri türlerini tanımlar. Vite, geliştirme sunucusunu ve üretim derlemesini sağlar.','Yönetici oturumu','10,5')
video('proje','Yeni proje, ekibin ortak çalışma alanı','Proje oluşturma','Yönetici ad, açıklama ve tarihleri kaydeder. Görevler, üyeler ve dosyalar aynı proje kimliğine bağlanır.','Yeni proje formu','10,5')
video('uye','Yönetici proje üyeliğini düzenler','Üye ekleme ve çıkarma','Yönetici kullanıcıyı listeden seçer. Üye yalnızca erişebildiği projeleri görür. Çıkar işlemi hesabı korur ve üyeliği sonlandırır.','Üye ekleme','11')
video('kanban','Kanban kartı işin durumunu gösterir','Atama ve durum geçmişi','Göreve sorumlu atarız. Kartı taşıdığımızda durumu değişir. Görev ayrıntısında yorumları ve geçişleri izleriz.','Kanban hareketi','14')
video('takvim','Takvim aynı güne denk gelen işleri gösterir','Günlük iş yükü','Görev tarihleri takvimde görünür. Ekip bir önceki veya sonraki aya geçerek yaklaşan teslimleri gözden geçirir.','Takvim görünümü','10,8')
video('gantt','Gantt görünümünde görev süreleri','Salt okunur çizelge','Her çubuk bir görevin başlangıç ve bitişini gösterir. Tarihleri görev formundan değiştiririz.','Gantt görünümü','11,2')
video('dosya','Dosya paylaşımı proje erişimine bağlı','Yükleme ve indirme','Kullanıcı dosyayı projeye veya bir göreve ekler. Sunucu dosya türünü ve 10 MB sınırını denetler. İndirme için erişimi yeniden kontrol eder.','PDF yükleme','15')
video('rapor','Etkinlik Sitesi’nde 10 görevden 4’ü tamamlandı','%40 ilerleme, 3 gecikme','Demo projesinde kişi tablosu iş dağılımını gösterir. Tarih filtresi seçili dönemde açılan ve tamamlanan görevleri ayrı sayar.','Üç rapor görünümü','19')
pg('05    TEST     /     GITHUB ACTIONS','Testler üç düzeyde çalışıyor','GitHub CLI    /    Actions 50067217081 ve test günlüklerinden seçili satırlar',ci)
list([['Birim','Tek bir iş kuralını sınarız. Örneğin boş projede ilerleme %0 olmalı.'],['Entegrasyon','API isteğinin yetki, doğrulama ve veritabanı sonucunu birlikte kontrol ederiz.'],['Uçtan uca','Playwright, Chromium’da üye ekleme gibi gerçek kullanıcı akışlarını yürütür.']],.55,1.83,5.72,1.61)
img('ci',6.69,1.95,6);img('log',6.69,4.76,6)
pg('05    TEST     /     17 ARALIK 2026','Çalıştırılan 422 otomatik testin tamamı geçti','develop bff9505    /    CI 50067217081    /    Yedi todo kapsam dışında',ci)
stat('422 / 422','başarılı test',.56,1.8,4.72,G,60)
graph('Test',['Chromium E2E','İstemci','Sunucu'],[25,108,289],[C,B,G],5.44,1.7,7.31,2.8,360)
t('Sunucu kod kapsamı',.57,3.69,4.85,.54,20,C,true)
table([['Satır','Komut','Dal','Fonksiyon'],['%98,1','%97,17','%89,55','%100']],[3.03,3.03,3.03,3.18],4.75,1.65,24)
pg('06    KAPANIŞ     /     RAPORLAMA','On haftalık rapor, kararları teslimlere bağlıyor','Rapor 10    /    7–12 Aralık ve 14 Aralık güncellemesi',doc+'docs/sprints/rapor-10.pdf')
table([['Belge','Kapsam','Ne için kullanıyoruz?'],['Rapor 1–9','Sprint 0–8','Planlanan ve gerçekleşen işleri karşılaştırmak'],['Rapor 10','Ek hafta','İncelemedeki işleri ve birleşmeleri ayırmak'],['Test raporu','Sürüm ve CI kayıtları','Sonucun hangi kodda ölçüldüğünü görmek'],['Kullanım kılavuzu','Rol ve ekran adımları','Kullanıcının işlemi tekrar edebilmesini sağlamak']],[3.1,3.59,5.67],1.77,3.94,18)
t('Üyelik ekranı 12 Aralık’ta incelemedeydi. 14 Aralık’ta birleşti. 15 Aralık’ta manuel kontrolden geçti.',.56,5.93,12.13,.72,19,C)
pg('06    KAPANIŞ','', 'SEK TECH     /     Yazılım Proje Yönetimi     /     21 Aralık 2026')
t('Teşekkür ederiz.',.53,1.16,12.15,1.14,54,C,true)
t('Beş modül aynı projede buluştu.',.56,2.67,6,1.14,29,W,true)
t('Rol ve üyelik, görev takibi, takvim, dosyalar ve raporlar birlikte çalışıyor.',.56,3.99,5.72,1.28,21)
t('Uygulamaya kurulum ve API belgeleri, test kayıtları ve sekiz ekran videosu eşlik ediyor.',.56,5.38,5.91,1.13,17,M)
img('../v2/oran',6.9,3.16,5.88)
t('GitHub • Proje deposu',6.91,5.43,5.83,.62,20,C,true,'left',U)
if(n!==26||y0!==600)throw Error('Akış')
fs.writeFileSync('../konusmaci-notlari.md','# Ekip dağılımı • 10 dakika\n\nSlayt 15–22 arasında videoyu başlatıp konuşmayı kayıt üzerinde sürdürün.\n\n'+notes.join('\n\n')+'\n')
fs.writeFileSync('../mert-raporlama.md','# Mert Yanık • Raporlama ve kapanış\n\n'+notes.slice(-2).join('\n\n')+'\n')
fs.writeFileSync('../final-sunum.md','# SEK TECH • 21 Aralık 2026\n\n[Sunum](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Ekip planı](konusmaci-notlari.md)\n\n'+outline.join('\n\n')+'\n')
fs.writeFileSync('kontrol.json',JSON.stringify({boxes}))
await p.writeFile({fileName:process.env.STATIC_PPT||'../final-sunum.pptx',compression:true})
}
main()
