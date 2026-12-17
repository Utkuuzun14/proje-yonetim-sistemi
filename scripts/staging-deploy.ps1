# =============================================================================
# SEK TECH — Staging Ortamı Dağıtım ve Doğrulama Betiği (PowerShell) — #59, #73
# Sorumlu: Buğra Durmuş (Veri Tabanı Yöneticisi / DevOps)
# #73 güncellemesi Buğra'nın yerine geçici olarak Mustafa Şahin tarafından yapıldı.
# Kullanım (depo kökünden): .\scripts\staging-deploy.ps1   [-SkipDemo]
# Bash sürümüyle (scripts/staging-deploy.sh) aynı adımları izler.
# Geri yükleme provası için Git Bash'te: ./scripts/staging-restore-rehearsal.sh
# =============================================================================
param([switch]$SkipDemo)
$ErrorActionPreference = 'Stop'
$Api = 'http://127.0.0.1:5001'
$Web = 'http://localhost:3001'

function Fail($msg) { Write-Host "❌ $msg" -ForegroundColor Red; exit 1 }

Write-Host '==========================================' -ForegroundColor Cyan
Write-Host '🚀 SEK TECH Staging Ortamı Başlatılıyor...' -ForegroundColor Cyan
Write-Host '==========================================' -ForegroundColor Cyan

Write-Host "`n▶ 1/4 Konteynerler kuruluyor"
docker compose -f docker-compose.staging.yml up --build -d --wait --wait-timeout 240
if ($LASTEXITCODE -ne 0) { Fail 'Staging ortamı başlatılamadı!' }
Write-Host '✅ Staging konteynerleri ayakta ve sağlıklı.' -ForegroundColor Green

Write-Host "`n▶ 2/4 Sağlık ve uçtan uca erişim"
try {
    if ((Invoke-RestMethod "$Api/api/health").data.database -ne 'up') { Fail 'API sağlık kontrolü başarısız' }
    Write-Host "✅ API doğrudan: $Api/api/health" -ForegroundColor Green
    $null = Invoke-WebRequest "$Web/" -UseBasicParsing
    Write-Host "✅ Arayüz: $Web" -ForegroundColor Green
    if ((Invoke-RestMethod "$Web/api/health").data.database -ne 'up') { Fail 'Arayüz /api isteklerini API''ye iletemiyor' }
    Write-Host "✅ Arayüz → nginx → API: $Web/api/health" -ForegroundColor Green
    $body = '{"email":"hakan@sektech.com","password":"Password123!"}'
    $token = (Invoke-RestMethod "$Web/api/auth/login" -Method Post -ContentType 'application/json' -Body $body).data.token
    Write-Host '✅ Giriş (hakan@sektech.com, nginx üzerinden)' -ForegroundColor Green
} catch { Fail "Servislere erişilemedi: $_" }

if (-not $SkipDemo) {
    Write-Host "`n▶ 3/4 Demo verisi yükleniyor (database/demo-veri.sql)"
    # PowerShell 5.1 native komuta boruyla UTF-8 göndermediği için dosya konteynere kopyalanır
    docker cp database/demo-veri.sql sektech-staging-db:/tmp/demo-veri.sql
    docker exec sektech-staging-db psql -U staging_admin -d sektech_staging -v ON_ERROR_STOP=1 -q -f /tmp/demo-veri.sql
    if ($LASTEXITCODE -ne 0) { Fail 'Demo verisi yüklenemedi' }
    $projectId = (docker exec sektech-staging-db psql -U staging_admin -d sektech_staging -At -c "SELECT id FROM projects WHERE name = 'Etkinlik Sitesi'").Trim()
    $r = (Invoke-RestMethod "$Web/api/projects/$projectId/reports/progress" -Headers @{ Authorization = "Bearer $token" }).data
    if ("$($r.total)/$($r.completion_rate)/$($r.overdue)" -ne '10/40/3') { Fail "Demo raporu beklenenden farklı: $($r.total)/$($r.completion_rate)/$($r.overdue)" }
    Write-Host "✅ Demo projesi #${projectId}: 10 görev, %40 tamamlandı, 3 geciken" -ForegroundColor Green
}

Write-Host "`n▶ 4/4 Port güvenliği (yalnız arayüz dışarı açık olmalı)"
foreach ($svc in @(@('staging-server', 5000), @('staging-db', 5432))) {
    $bind = docker compose -f docker-compose.staging.yml port $svc[0] $svc[1]
    if ($bind -notlike '127.0.0.1:*') { Fail "$($svc[0]) dışarı açık ($bind). TRUST_PROXY=true iken API portu açılmamalı (#73)." }
    Write-Host "✅ $($svc[0]) yalnız yerelden: $bind" -ForegroundColor Green
}

Write-Host "`n🎉 Staging ortamı devreye alındı ve doğrulandı!" -ForegroundColor Green
Write-Host "   Arayüz: $Web   ·   API dokümanı: $Api/api/docs"
