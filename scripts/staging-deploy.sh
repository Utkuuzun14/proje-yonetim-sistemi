#!/usr/bin/env bash
# =============================================================================
# SEK TECH — Staging Ortamı Dağıtım ve Doğrulama Betiği — Sprint 5 (#59), Sprint 7 (#73)
# Sorumlu: Buğra Durmuş (Veri Tabanı Yöneticisi / DevOps)
# #73 güncellemesi Buğra'nın yerine geçici olarak Mustafa Şahin tarafından yapıldı.
#
# Kullanım (depo kökünden): ./scripts/staging-deploy.sh
#   1. Konteynerleri kurar ve sağlıklı olmalarını bekler
#   2. API'yi hem doğrudan (127.0.0.1:5001) hem arayüzün nginx vekili üzerinden (:3001/api) doğrular
#   3. Demo verisini (database/demo-veri.sql, "Etkinlik Sitesi") yükler ve rapor sayılarını denetler
#   4. API ve VT portlarının dışarı açık olmadığını denetler
# DEMO_VERI=0 ile 3. adım atlanır.
# =============================================================================
set -euo pipefail

COMPOSE=(docker compose -f docker-compose.staging.yml)
API=http://127.0.0.1:5001
WEB=http://localhost:3001
DB_CONTAINER=sektech-staging-db
PSQL=(docker exec -i "${DB_CONTAINER}" psql -U staging_admin -d sektech_staging -v ON_ERROR_STOP=1 -q)

step() { echo; echo "▶ $*"; }
fail() { echo "❌ $*" >&2; exit 1; }

# JSON yanıttan tek alan okur (node her geliştirici makinesinde ve CI'da var)
json() { node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const v=($1)(JSON.parse(s));console.log(typeof v==='object'?JSON.stringify(v):v)})"; }

echo "=========================================="
echo "🚀 SEK TECH Staging Ortamı Başlatılıyor..."
echo "=========================================="

step "1/4 Konteynerler kuruluyor"
"${COMPOSE[@]}" up --build -d --wait --wait-timeout 240
"${COMPOSE[@]}" ps
echo "✅ Staging konteynerleri ayakta ve sağlıklı."

step "2/4 Sağlık ve uçtan uca erişim"
curl -fsS "${API}/api/health" | grep -q '"database":"up"' || fail "API sağlık kontrolü başarısız (${API})"
echo "✅ API doğrudan: ${API}/api/health"
curl -fsS -o /dev/null "${WEB}/" || fail "Arayüz açılmıyor (${WEB})"
echo "✅ Arayüz: ${WEB}"
curl -fsS "${WEB}/api/health" | grep -q '"database":"up"' || fail "Arayüz /api isteklerini API'ye iletemiyor (nginx → server:5000)"
echo "✅ Arayüz → nginx → API: ${WEB}/api/health"
TOKEN=$(curl -fsS -X POST "${WEB}/api/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"hakan@sektech.com","password":"Password123!"}' | json 'b=>b.data.token')
[ -n "${TOKEN}" ] || fail "Seed kullanıcısıyla giriş yapılamadı"
echo "✅ Giriş (hakan@sektech.com, nginx üzerinden)"

if [ "${DEMO_VERI:-1}" = "1" ]; then
  step "3/4 Demo verisi yükleniyor (database/demo-veri.sql)"
  "${PSQL[@]}" < database/demo-veri.sql
  PID=$("${PSQL[@]}" -At -c "SELECT id FROM projects WHERE name = 'Etkinlik Sitesi'")
  [ -n "${PID}" ] || fail "Demo projesi oluşmadı"
  REPORT=$(curl -fsS "${WEB}/api/projects/${PID}/reports/progress" -H "Authorization: Bearer ${TOKEN}")
  SUMMARY=$(echo "${REPORT}" | json 'b=>[b.data.total,b.data.completion_rate,b.data.overdue].join("/")')
  [ "${SUMMARY}" = "10/40/3" ] || fail "Demo raporu beklenenden farklı: toplam/oran/geciken = ${SUMMARY} (beklenen 10/40/3)"
  echo "✅ Demo projesi #${PID}: 10 görev, %40 tamamlandı, 3 geciken"
else
  step "3/4 Demo verisi atlandı (DEMO_VERI=0)"
fi

step "4/4 Port güvenliği (yalnız arayüz dışarı açık olmalı)"
for svc in staging-server:5000 staging-db:5432; do
  bind=$("${COMPOSE[@]}" port "${svc%%:*}" "${svc##*:}")
  case "${bind}" in
    127.0.0.1:*) echo "✅ ${svc%%:*} yalnız yerelden: ${bind}" ;;
    *) fail "${svc%%:*} dışarı açık (${bind}). TRUST_PROXY=true iken API portu açılmamalı (#73)." ;;
  esac
done

echo
echo "🎉 Staging ortamı devreye alındı ve doğrulandı!"
echo "   Arayüz: ${WEB}   ·   API dokümanı: ${API}/api/docs"
