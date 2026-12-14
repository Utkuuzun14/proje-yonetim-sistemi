# =============================================================================
# SEK TECH — Yedek Demo Ortamı (Docker'sız yerel kurulum) — Sprint 8 (#80)
# Sorumlu: Buğra Durmuş (Veri Tabanı Yöneticisi / DevOps)
# Buğra'nın yerine geçici olarak Mustafa Şahin hazırladı.
#
# Sunum makinesinde Docker Desktop çalışmazsa sistemi yalnız Node.js 20+ ve PostgreSQL 15 ile kurar:
#   VT oluştur → şema + migration + seed + demo verisi → API (:5000) → derlenmiş arayüz (:4173)
#
# Kullanım (depo kökünden, PowerShell):
#   .\scripts\yedek-demo.ps1 -DbPassword <postgres_parolası>          # kur ve başlat
#   .\scripts\yedek-demo.ps1 -DbPassword ... -Reset                   # VT'yi silip sıfırdan kur
#   .\scripts\yedek-demo.ps1 -DbPassword ... -SkipInstall             # npm ci ve derlemeyi atla (2. çalıştırma;
#                                                                     derleme başka API adresi içinse yine derlenir, #169)
#   .\scripts\yedek-demo.ps1 -Stop                                    # API ve arayüzü durdur
# Varsayılan bağlantı: postgres@localhost:5432, VT adı sektech_demo (geliştirme VT'sine dokunmaz).
# =============================================================================
param(
    [string]$DbHost = 'localhost',
    [int]$DbPort = 5432,
    [string]$DbUser = 'postgres',
    [string]$DbPassword = $env:PGPASSWORD,
    [string]$DbName = 'sektech_demo',
    [int]$ApiPort = 5000,
    [int]$WebPort = 4173,
    [switch]$Reset,
    [switch]$SkipInstall,
    [switch]$Stop
)
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$PidFile = Join-Path $Root '.yedek-demo.pids'
$LogDir = Join-Path $Root '.yedek-demo-log'

function Step($msg) { Write-Host "`n▶ $msg" -ForegroundColor Cyan }
function Ok($msg) { Write-Host "✅ $msg" -ForegroundColor Green }
function Fail($msg) { Write-Host "❌ $msg" -ForegroundColor Red; exit 1 }

function Stop-Demo {
    if (Test-Path $PidFile) {
        foreach ($p in Get-Content $PidFile) {
            # npx/npm alt süreçleriyle birlikte kapat
            & taskkill.exe /PID $p /T /F 2>$null | Out-Null
        }
        Remove-Item $PidFile -Force
        Ok 'Yedek demo durduruldu.'
    } else {
        Write-Host 'Çalışan yedek demo yok.'
    }
}

if ($Stop) { Stop-Demo; exit 0 }
if (Test-Path $PidFile) { Stop-Demo }

Write-Host '==============================================' -ForegroundColor Cyan
Write-Host "🛟 SEK TECH Yedek Demo Ortamı (Docker'sız)" -ForegroundColor Cyan
Write-Host '==============================================' -ForegroundColor Cyan

Step '1/5 Ön koşullar'
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Fail 'Node.js bulunamadı (20 veya üstü gerekli): https://nodejs.org' }
$nodeMajor = [int]((node --version).TrimStart('v').Split('.')[0])
if ($nodeMajor -lt 20) { Fail "Node.js 20+ gerekli, kurulu: $(node --version)" }
$psql = (Get-Command psql -ErrorAction SilentlyContinue).Source
if (-not $psql) {
    $psql = Get-ChildItem 'C:\Program Files\PostgreSQL\*\bin\psql.exe' -ErrorAction SilentlyContinue |
        Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName
}
if (-not $psql) { Fail 'psql bulunamadı. PostgreSQL 15 kurun: https://www.postgresql.org/download/windows/' }
if (-not $DbPassword) { Fail '-DbPassword verin (PostgreSQL kurulumunda belirlenen parola) ya da PGPASSWORD ortam değişkenini ayarlayın.' }
if ($DbName -notmatch '^[a-z0-9_]+$') { Fail "Geçersiz VT adı: $DbName" }
foreach ($port in @($ApiPort, $WebPort)) {
    if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
        Fail "Port $port kullanımda (Docker'daki sistem açık olabilir: docker compose down). Farklı port için -ApiPort / -WebPort."
    }
}
$env:PGPASSWORD = $DbPassword
$env:PGCLIENTENCODING = 'UTF8' # Windows'ta seed.sql'deki Türkçe karakterler bozulmasın
$env:PGOPTIONS = '-c client_min_messages=warning'
Ok "Node $(node --version) · $psql"

function Invoke-Psql([string]$db, [string[]]$extra) {
    & $psql -h $DbHost -p $DbPort -U $DbUser -d $db -v ON_ERROR_STOP=1 -q @extra | Out-Null
    if ($LASTEXITCODE -ne 0) { Fail "psql hatası ($db): $($extra -join ' ')" }
}

Step "2/5 Veri tabanı ($DbName@${DbHost}:$DbPort)"
$exists = & $psql -h $DbHost -p $DbPort -U $DbUser -d postgres -At -c "SELECT 1 FROM pg_database WHERE datname = '$DbName'"
if ($LASTEXITCODE -ne 0) { Fail "PostgreSQL'e bağlanılamadı ($DbUser@${DbHost}:$DbPort). Servis çalışıyor mu, parola doğru mu?" }
if ($exists -and $Reset) {
    Invoke-Psql 'postgres' @('-c', "DROP DATABASE $DbName WITH (FORCE)")
    $exists = $null
}
if (-not $exists) {
    Invoke-Psql 'postgres' @('-c', "CREATE DATABASE $DbName ENCODING 'UTF8' TEMPLATE template0")
    # docker-compose.yml ile aynı sıra: şema → migration 002–004 → seed
    $files = @('database/init.sql') +
        (Get-ChildItem (Join-Path $Root 'database/migrations') -Filter '0*.sql' | Where-Object Name -ne '001_baslangic.sql' |
            Sort-Object Name | ForEach-Object { "database/migrations/$($_.Name)" }) +
        @('database/seed.sql')
    foreach ($f in $files) { Invoke-Psql $DbName @('-f', (Join-Path $Root $f)) }
    Ok "Şema ve örnek veri yüklendi ($($files.Count) dosya)"
} else {
    Ok 'VT zaten var, korunuyor (sıfırlamak için -Reset)'
}
Invoke-Psql $DbName @('-f', (Join-Path $Root 'database/demo-veri.sql'))
Ok 'Demo verisi (Etkinlik Sitesi) bugünün tarihine göre yüklendi'

# IPv4 sabit: vite preview yalnız 127.0.0.1'i dinler, "localhost" bazı makinelerde ::1'e çözülür
$ApiUrl = "http://127.0.0.1:$ApiPort"
$WebUrl = "http://127.0.0.1:$WebPort"

Step '3/5 Bağımlılıklar ve arayüz derlemesi'
# API adresi derleme anında arayüze gömülür (VITE_API_URL). client/dist başka bir adresle derlenmişse
# (ör. Docker'daki '/api' ya da farklı -ApiPort) -SkipInstall'da bile yeniden derlenir (#169).
$ClientApiUrl = "$ApiUrl/api"
$BuildStamp = Join-Path $Root 'client/dist/.yedek-demo-api-url'
$builtFor = if (Test-Path $BuildStamp) { (Get-Content $BuildStamp -Raw).Trim() } else { $null }
$installed = 0
foreach ($dir in @('server', 'client')) {
    if ($SkipInstall -and (Test-Path (Join-Path $Root "$dir/node_modules"))) { continue }
    Push-Location (Join-Path $Root $dir)
    try {
        npm ci --no-audit --no-fund --loglevel=error
        if ($LASTEXITCODE -ne 0) { Fail "npm ci başarısız ($dir)" }
    } finally { Pop-Location }
    $installed++
}
if (-not $SkipInstall -or $builtFor -ne $ClientApiUrl -or -not (Test-Path (Join-Path $Root 'client/dist/index.html'))) {
    if ($SkipInstall) { Write-Host "   Mevcut derleme bu demo için değil ($(if ($builtFor) { $builtFor } else { 'adres bilinmiyor' })), yeniden derleniyor..." }
    Push-Location (Join-Path $Root 'client')
    try {
        $env:VITE_API_URL = $ClientApiUrl
        npx vite build --logLevel error
        if ($LASTEXITCODE -ne 0) { Fail 'Arayüz derlenemedi' }
    } finally { Remove-Item Env:VITE_API_URL -ErrorAction SilentlyContinue; Pop-Location }
    Set-Content -Path $BuildStamp -Value $ClientApiUrl -Encoding ASCII
    Ok "Arayüz derlendi (API: $ClientApiUrl)$(if ($installed) { ", $installed klasörde bağımlılıklar kuruldu" })"
} else {
    Ok "Atlandı (-SkipInstall): derleme zaten $ClientApiUrl için"
}

Step '4/5 API ve arayüz başlatılıyor'
New-Item -ItemType Directory -Force $LogDir | Out-Null
$env:NODE_ENV = 'production'
$env:PORT = "$ApiPort"
$env:DATABASE_URL = "postgresql://${DbUser}:$([uri]::EscapeDataString($DbPassword))@${DbHost}:$DbPort/$DbName"
$env:JWT_SECRET = "yedek-demo-$([guid]::NewGuid())"
$env:CORS_ORIGIN = $WebUrl
$env:UPLOAD_DIR = Join-Path $Root 'server/uploads-demo'
$api = Start-Process node -ArgumentList 'src/server.js' -WorkingDirectory (Join-Path $Root 'server') -WindowStyle Hidden -PassThru `
    -RedirectStandardOutput (Join-Path $LogDir 'api.log') -RedirectStandardError (Join-Path $LogDir 'api.err.log')
$web = Start-Process cmd.exe -ArgumentList '/c', "npx vite preview --port $WebPort --strictPort --host 127.0.0.1" `
    -WorkingDirectory (Join-Path $Root 'client') -WindowStyle Hidden -PassThru `
    -RedirectStandardOutput (Join-Path $LogDir 'web.log') -RedirectStandardError (Join-Path $LogDir 'web.err.log')
@($api.Id, $web.Id) | Set-Content $PidFile

Step '5/5 Doğrulama'
$deadline = (Get-Date).AddSeconds(60)
$healthy = $false
while ((Get-Date) -lt $deadline -and -not $healthy) {
    Start-Sleep -Milliseconds 500
    try {
        $healthy = ((Invoke-RestMethod "$ApiUrl/api/health" -TimeoutSec 2).data.database -eq 'up') -and
            ((Invoke-WebRequest $WebUrl -UseBasicParsing -TimeoutSec 2).StatusCode -eq 200)
    } catch { $healthy = $false }
}
if (-not $healthy) { Stop-Demo; Fail "Servisler 60 sn içinde ayağa kalkmadı. Loglar: $LogDir" }
$token = (Invoke-RestMethod "$ApiUrl/api/auth/login" -Method Post -ContentType 'application/json' `
    -Headers @{ Origin = $WebUrl } -Body '{"email":"hakan@sektech.com","password":"Password123!"}').data.token
$projectId = (& $psql -h $DbHost -p $DbPort -U $DbUser -d $DbName -At -c "SELECT id FROM projects WHERE name = 'Etkinlik Sitesi'").Trim()
$r = (Invoke-RestMethod "$ApiUrl/api/projects/$projectId/reports/progress" -Headers @{ Authorization = "Bearer $token" }).data
if ("$($r.total)/$($r.completion_rate)/$($r.overdue)" -ne '10/40/3') { Fail "Demo raporu beklenenden farklı: $($r.total)/$($r.completion_rate)/$($r.overdue)" }
Ok "API sağlıklı, giriş çalışıyor, demo raporu: 10 görev / %40 / 3 geciken"

Write-Host "`n🎉 Yedek demo hazır" -ForegroundColor Green
Write-Host "   Arayüz:  $WebUrl   (hakan@sektech.com / Password123!)"
Write-Host "   Swagger: $ApiUrl/api/docs"
Write-Host "   Durdurmak için: .\scripts\yedek-demo.ps1 -Stop   ·   Loglar: $LogDir"
