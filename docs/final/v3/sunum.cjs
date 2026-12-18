const P=require('pptxgenjs'),fs=require('fs'),{execFileSync:run}=require('child_process'),qr=require('qrcode'),{PNG}=require('pngjs');
process.chdir(__dirname)
const p=new P(),a=require('./akis.json'),U='https://github.com/Utkuuzun14/proje-yonetim-sistemi',sha='bff95054c223fe3f32ad49b094711f4ba143a5f0',doc=U+'/blob/'+sha+'/',ci=U+'/actions/runs/50067217081',issue=n=>U+'/issues/'+n,pr=n=>U+'/pull/'+n;
const tests=[289,108,25],total=tests.reduce((u,v)=>u+v),cover=[97.17,89.55,100,98.1];
p.layout='LAYOUT_WIDE';p.title='SEK TECH • Proje Yönetim Platformu';p.author='SEK TECH';p.theme={headFontFace:'Arial',bodyFontFace:'Arial',lang:'tr-TR'};
const D='103A32',N='111C2E',W='FFFEF8',M='94A3B8',B='3B82F6',C='C6F47A',G='10B981',O='F59E0B';
let s,n=0,y0=0,note='',outline=[],notes=[],imgs=[],boxes=[];
const time=u=>[Math.floor(u/60),u%60].map(x=>String(x).padStart(2,'0')).join(':')
function t(str,x,y,w,h,size=20,c=W,b=false,align='left',link){
let opts={x,y,w,h,margin:0,align,valign:'middle',fontFace:'Arial',bold:b,fontSize:size,color:c,paraSpaceAfter:0,paraSpaceBefore:0,lang:'tr-TR',objectName:str.slice(0,28),wrap:true}
if(link)opts.hyperlink=typeof link=='number'?{slide:link}:{url:link}
s.addText(str,opts);boxes.push([n,x,y,w,h,str])
}
function line(x,y,w,c=B,h=0,arrow=false){s.addShape(p.ShapeType.line,{x,y,w,h,line:{color:c,width:arrow?2.6:1.1,...(arrow?{endArrowType:'triangle'}:{})}})}
function img(k,x,y,w){let data=fs.readFileSync(k+'.png'),r=PNG.sync.read(data),h=w*r.height/r.width;s.addImage({data:'data:image/png;base64,'+data.toString('base64'),x,y,w,h,altText:k});boxes.push([n,x,y,w,h,'@'+k]);imgs.push([n,k]);return h}
const paper='FAF9F3',gray='41635A',green='087256'
let ink,accent
function page(label,title='',dark=false){
 s=p.addSlide();n++;s.background={color:dark?D:paper};ink=dark?W:D;accent=dark?C:green
 t(label,.56,.29,11.1,.38,15,accent,true)
 t(String(n).padStart(2,'0'),11.97,.29,.78,.38,16,accent,true,'right')
 if(title)t(title,.54,.93,12.3,.86,35,ink,true)
 let name=title||label
outline.push('## '+n+'. '+name+'\n\n'+a[n-1][2])
let [sec,who,msg]=a[n-1],slot=time(y0)+'–'+time(y0+sec);y0+=sec
notes.push('## '+n+'. '+who+' • '+slot+'\n\n'+msg)
s.addNotes(slot+' • '+msg)
}
function say(str,x,y,w,h,sz=22,b=false,c=ink){t(str,x,y,w,h,sz,c,b)}
function rows(data,y=2.1,dy=1.07,x=.58,w=12,k=3.7,sz=21){data.forEach(([l,r],i)=>{say(l,x,y+i*dy,k-.12,dy-.03,sz,true,accent);say(r,x+k,y+i*dy,w-k,dy-.03,sz)})}
function foot(msg,url){t(msg,.58,6.8,12.1,.42,14,accent,true,'left',url)}
function large(l,r){say(l,.52,1.38,12.2,2.45,55,true);say(r,.59,4.34,11.9,1.55,28,false,accent)}
async function main(){
page('SEK TECH                                             21 ARALIK 2026','',true)
say('Proje Yönetim\nPlatformu',.5,1.56,6.94,2.55,50,true)
say('Bir görevin ilk atamadan teslim raporuna kadar izlediği yol',.57,4.68,6.14,1.5,24,false,C)
img('../v2/pano',7.46,2.02,5.47)
page('01    /    EKİP','SEK TECH ekibi')
img('yol',.34,2.36,6.13)
rows([['Hakan Koço','Proje planı ve koordinasyon'],['Abdulkahhar Türkoğlu','Gereksinimler ve müşteri kabulü'],['Mustafa Şahin','Backend, REST API ve yetkiler'],['Buğra Durmuş','Veritabanı ve dağıtım'],['Ümit Efe Özkaleli','Arayüz ve API bağlantıları'],['Utku Uzun','Test otomasyonu ve CI'],['Mert Yanık','Analiz ve raporlama']],1.93,.66,6.66,6.52,2.73,15)
foot('Proje yol haritası   /   s. 5–6',doc+'docs/yol-haritasi.pdf')
page('01    /    ÜRÜN','Görev kimde, ne zaman bitecek?')
img('../v2/pano',.55,2.16,8.25)
say('Kanban panosu',9.15,2.29,3.85,.78,25,true,accent)
say('Ekip aynı kartta sorumluyu, teslim tarihini ve işin durumunu görür.',9.15,3.24,3.73,2.7,22)
page('01    /    PROJE YÖNETİMİ','GitHub’da proje boyunca açılan kayıtlar',true)
;[['104','İş kartı'],['86','Pull request'],['74','Birleşen PR']].forEach(([v,l],i)=>{say(v,.51+4.24*i,2,3.7,1.83,82,true,C);say(l,.6+4.24*i,3.94,3.9,.76,25,true)})
say('86 PR’ın 10’u birleşmeden kapandı. 2 PR hâlâ açık.',.6,5.36,12,.83,24)
foot('GitHub   /   Tüm dallar, 18 Aralık 2026',U+'/pulls?q=is%3Apr')
page('01    /    SPRINT PLANI','İlk sürüm hedefi iki hafta kaydı')
rows([['8 Kasım','İlk çalışan sürüm için planladığımız tarih'],['22–23 Kasım','v0.5 birleşti. Ertesi gün yedi kabul senaryosu geçti.'],['29 Kasım','Yeni özellik eklemeyi durdurduk.'],['9 Aralık','v1.0-rc1 sürüm adayını hazırladık.']],2,.99)
foot('Sprint 0–8    /    Final sunumu hedefi 21 Aralık')
page('01    /    HAFTALIK KOORDİNASYON','Bir kartı teslimata kadar nasıl izledik?')
say('GitHub Projects',.58,2,6.55,.6,23,true,accent)
say('Pull request',7.34,2,5.53,.6,23,true,accent)
img('board',.56,2.84,6.47);img('pr',7.33,2.84,5.47)
say('Kart #179 için sorumluyu ve bekleyen işleri haftalık kontrolde izledik.',.58,4.73,6.4,1.58,21)
say('İnceleme ve CI sonrasında ekip #185’i develop dalına aldı.',7.34,4.73,5.42,1.58,21)
foot('GitHub CLI   /   Üyelik ekranı değişikliği',pr(185))
page('01    /    KAPSAM VE RİSK','Özellikleri dondurduk. Üyelik neden eklendi?')
img('karar',6.73,2.3,6.07)
say('Yönetici, ekranda proje ekibini kuramıyordu.',.58,2.13,5.93,1.35,27,true)
say('Karar 16 ile mevcut API’ye üye ekleme ve çıkarma ekranı bağladık. API sözleşmesi aynı kaldı.',.58,3.65,5.86,2.36,21)
say('14 Aralık’ta kod birleşti. 15 Aralık’ta ekip iki tarayıcıda erişimi sınadı.',6.75,4.93,6,1.42,19)
foot('9 Aralık   /   Karar 16',issue(168))
page('02    /    GEREKSİNİMLER VE MÜŞTERİ KABULÜ','Kimler proje ekibini değiştirebilir?',true)
say('FR-05',.52,2.05,5.1,1.66,62,true,C)
say('Proje üyeliği',.58,3.91,5.04,.92,30,true)
rows([['Yönetici','Üyeyi ekler ve listede görür.'],['Ekip üyesi','Üyelik listesini değiştiremez.'],['Kontrol','Üye çıkarıldıktan sonra erişimi yeniden dene.']],2,1.31,5.82,7.04,2.38,19)
foot('SRS v1.1   /   Proje üyeliği',doc+'docs/SEK_TECH_SRS_v1.1.md')
page('02    /    KULLANICI KABUL TESTİ','Üyeliği iki tarayıcıda sınadık')
say('Proje aç   →   Üye ekle   →   Görev ata   →   Erişimi kontrol et',.55,2.01,12.3,.96,26,true,accent)
rows([['23 Kasım','İlk sürümün 7 kabul senaryosu geçti.'],['5 Aralık','Raporlama için 7 senaryo geçti.'],['15 Aralık','D2 üyelik kontrolü Chrome 158 ve Firefox 142.0.1’de geçti.']],3.35,1,.58,12.1,2.75,20)
foot('Manuel kabul kaydı   /   #181',issue(181))
page('03    /    BACKEND     •     MİMARİ VE REST API','Üye ekleme isteği sunucuya nasıl ulaşır?',true)
say('React    →    Express API    →    PostgreSQL',.54,2.28,12.4,1.25,36,true,C)
rows([['İstemci','Seçilen kullanıcıyı ve proje kimliğini API’ye gönderir.'],['Sunucu','Oturumu ve yönetici yetkisini doğrular.'],['Veritabanı','Kullanıcı ile proje arasındaki üyeliği kaydeder.']],3.82,.85,.59,12.1,2.65,20)
foot('Sistem mimarisi',doc+'docs/backend/teknoloji-notu-ve-mimari.md')
page('03    /    REST API VE JWT','Oturum açmak hangi yetkileri verir?')
rows([['POST   /api/auth/login','Sunucu parolayı doğrular ve imzalı bir JWT üretir.'],['POST   /api/projects/{id}/members','Sunucu yönetici yetkisini denetler.'],['GET     /api/files/{id}/download','Sunucu dosyanın bağlı olduğu projeye erişimi kontrol eder.']],2,1.16,.57,12.19,6.15,19)
say('JWT kimliği doğrular. Rol ve proje üyeliği, izin verilen işlemleri belirler.',.58,5.7,12.1,.87,21,true,accent)
foot('OpenAPI sözleşmesi',doc+'server/src/docs/openapi.yaml')
page('03    /    SWAGGER VE OPENAPI','8–14 Aralık’ta kaç görev tamamlandı?')
img('swagger2',.56,1.95,12.17)
say('GET   /api/projects/3/reports/range?from=2026-12-08&to=2026-12-14',.57,3.88,12.2,.75,20,true)
say('HTTP 200      { "data": { "created": 3, "completed": 3 } }',.57,4.72,12.15,.65,21,true,accent)
say('Bu dönemde 3 görev açıldı, 3 görev tamamlandı. İki tarih de hesaba katıldı.',.57,5.6,12.16,.86,19)
foot('Etkinlik Sitesi    /    API yanıtından seçili alanlar',U+'/blob/7010def/docs/final/rapor-api-14-aralik.json')
page('04    /    BACKEND     •     VERİ MODELİ VE DAĞITIM','Sekiz tablo arasındaki ilişkiler',true)
rows([['Yetkiler','roles   →   users   →   project_members   ←   projects'],['Görevler','projects   →   tasks   →   task_status_history'],['Yorumlar','tasks   →   comments'],['Dosyalar','projects   →   files   ←   tasks  (isteğe bağlı)']],1.96,.94,.57,12.15,2.8,22)
say('Bir kullanıcı birden fazla projeye katılabilir. Her üyelik ayrı bir satırdır.',.58,5.97,12,.72,20,true,C)
foot('PostgreSQL   /   Şema',doc+'database/init.sql')
page('04    /    API VE VERİ TUTARLILIĞI','Kartı taşıdığımızda iki kayıt değişir')
say('PATCH   /api/tasks/{id}',.55,1.97,12,.87,30,true,accent)
rows([['tasks','Görevin yeni durumunu kaydet.'],['task_status_history','Eski ve yeni durumu geçmişe ekle.']],3.02,1,.58,12.13,4.44,22)
say('İki yazma tek işlemde gerçekleşir. Geçmiş kaydı başarısız olursa görev önceki durumunda kalır.',.58,5.28,12.08,1.23,23,true)
foot('Görev servisi   /   Kaynak kod',doc+'server/src/modules/tasks')
page('04    /    POSTGRESQL','Veritabanını dört adımda geliştirdik')
rows([['001    Şema','Sekiz tabloyu yabancı anahtarlarla bağladık.'],['002    Görevler','Görev türlerini ve tarih kısıtını ekledik.'],['003    Dosyalar','files.task_id ile dosyayı bir göreve bağlayabildik.'],['004    Raporlar','Proje, durum, sorumlu ve tarih sorgularına indeks ekledik.']],1.9,1.1,.59,12.1,3.92,21)
foot('Sıralı SQL değişiklikleri',doc+'database/migrations')
page('04    /    DOCKER COMPOSE VE STAGING','Yedeği geri yükleyip uygulamayı sınadık')
say('Docker Compose',.55,2.16,5.42,.86,30,true,accent)
say('İstemci, Express ve PostgreSQL birlikte başlar. Veritabanı ve yüklenen dosyalar ayrı kalıcı alanlarda tutulur.',.58,3.2,5.2,2.74,21)
rows([['backup.sh','Veritabanı yedeğini alır.'],['restore.sh','Yedeği ayrı ortamda geri yükler.'],['17 Aralık','Staging ve geri yükleme kontrolü geçti.']],2.07,1.36,6.32,6.56,2.28,19)
foot('GitHub Actions   /   Staging',U+'/actions/runs/50067214421')
;[
['giris','Oturum açma','React ve TypeScript ile hazırladığımız arayüz, yönetim işlemlerini kullanıcının rolüne göre gösterir.','Vite ile geliştirme ve derleme'],
['proje','Yeni proje','Yönetici ad, açıklama ve tarihleri girer. Ekip ve görevler bu projeye bağlanır.','Proje oluşturma formu'],
['uye','Ekip üyeliği','Yönetici kullanıcıyı seçer. Kayıttan sonra yeni üye listede görünür.','Üye ekleme ve çıkarma'],
['kanban','Kanban','Kartı taşıyınca görev durumu değişir. Ayrıntılarda önceki hareketleri görebiliriz.','Atama ve durum geçmişi'],
['takvim','Takvim','Aynı güne denk gelen teslimleri görüp iş yükünü günlere göre karşılaştırırız.','Gün ve ay görünümü'],
['gantt','Gantt','Her çubuk bir görevin başlangıç ve bitiş tarihlerini gösterir. Çakışan işleri aynı çizelgede görürüz.','Görev süreleri'],
['dosya','Dosyalar','Dosyayı projeye veya göreve ekleriz. Sunucu yüklemede tür ve boyutu, indirmede erişimi denetler.','Dosya yükleme ve indirme'],
['rapor','İlerleme raporu','Etkinlik Sitesi’nde 10 görevden 4’ü tamamlandı. 3 açık görevin teslim tarihi geçti.','%40 tamamlanma']
].forEach(([k,title,body,cap],i)=>{
page('05    /    FRONTEND     •     '+(i+1)+' / 8','',i===0)
say(title,.48,1.41,4.44,1.15,31,true)
say(body,.52,2.72,4.15,2.72,20)
say(cap,.52,5.55,4.18,.93,16,true,accent)
let w=8.05,x=5.05,y=1.02
 if(process.env.STATIC_PPT) s.addImage({path:k+".png",x,y,w,h:w/1.44}); else s.addMedia({type:'video',path:k+'.mp4',cover:'data:image/png;base64,'+fs.readFileSync(k+'.png').toString('base64'),x,y,w,h:w/1.44,objectName:k})
 boxes.push([n,x,y,w,w/1.44,'@'+k])
foot('Videoyu ayrı aç    /    '+['10,52','10,52','11','14','10,84','11,2','15','19'][i]+' sn','v3/'+k+'.mp4')
})
page('06    /    TEST VE KALİTE','Üç düzeyde neyi sınadık?',true)
rows([['Birim','Geciken görev sayısı doğru mu?'],['Entegrasyon','API üyeliği veritabanına yazdı mı?'],['E2E','Kullanıcı eklediği üyeyi tarayıcıda görebiliyor mu?']],1.98,1.42,.55,6.13,2.32,18)
img('ci',6.93,1.98,5.79);img('log',6.93,4.43,5.79)
foot('GitHub Actions    /    17 Aralık develop koşusu',ci)
page('06    /    OTOMATİK TEST SONUÇLARI','Çalıştırılan tüm testler geçti')
say('422 / 422',.5,2.08,6.4,1.45,62,true,accent)
say('289 sunucu, 108 istemci ve\n25 Chromium E2E testi',.57,3.76,6.05,1.34,23,true)
say('7 todo ve manuel kabul bu sayıya dahil değil.',.57,5.39,5.84,1.03,18)
say('Sunucu kod kapsamı',7,2,5.6,.74,23,true)
rows([['Satır','%98,1'],['Komut','%97,17'],['Dal','%89,55'],['Fonksiyon','%100']],2.94,.82,7,5.72,3.47,21)
foot('develop    /    bff9505    /    17 Aralık 2026',ci)
page('07    /    RAPORLAMA VE DOKÜMANTASYON','10 haftalık raporda teslimleri nasıl izledik?')
say('Üyelik ekranı',.54,2.11,5.45,.74,28,true,accent)
rows([['12 Aralık','İncelemede'],['14 Aralık','Kod birleşti'],['15 Aralık','Kabul testi geçti']],3,.98,.58,5.41,2.22,19)
say('Teslim belgeleri',6.35,2.11,6.43,.74,28,true,accent)
rows([['Rapor 1–10','Sprintler ve ek hafta'],['Test raporu','Sürüm ve test sonuçları'],['Kılavuz','Rol ve işlem adımları']],3,.98,6.36,6.53,2.68,18)
foot('Rapor 10   /   7–12 Aralık ve sonraki gelişmeler',pr(189))
page('07    /    TESLİM','',true)
large('Teşekkür ederiz.','Ekip aynı projede görev atayabilir, takvimi planlayabilir, dosya paylaşabilir ve ilerlemeyi raporlayabilir.')
foot('SEK TECH     /     Kaynak kod ve belgeler',U)
if(n!==28||y0!==600)throw Error('Akış')
fs.writeFileSync('../konusmaci-notlari.md','# Ekip dağılımı • 10 dakika\n\nSlayt 17–24 arasında videoyu başlatıp konuşmayı kayıt üzerinde sürdürün.\n\n'+notes.join('\n\n')+'\n')
fs.writeFileSync('../mert-raporlama.md','# Mert Yanık • Raporlama ve kapanış\n\n'+notes.slice(-2).join('\n\n')+'\n')
fs.writeFileSync('../final-sunum.md','# SEK TECH • 21 Aralık 2026\n\n[Sunum](final-sunum.pptx) · [PDF](final-sunum.pdf) · [Ekip planı](konusmaci-notlari.md)\n\n'+outline.join('\n\n')+'\n')
fs.writeFileSync('kontrol.json',JSON.stringify({boxes}))
await p.writeFile({fileName:process.env.STATIC_PPT||'../final-sunum.pptx',compression:true})
}
main()
