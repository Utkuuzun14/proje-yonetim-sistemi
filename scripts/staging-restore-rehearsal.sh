#!/usr/bin/env bash
# =============================================================================
# SEK TECH — Staging Yedekten Geri Yükleme Provası — Sprint 7 (#73)
# Sorumlu: Buğra Durmuş (Veri Tabanı Yöneticisi / DevOps)
# Buğra'nın yerine geçici olarak Mustafa Şahin hazırladı.
#
# Kullanım (depo kökünden, staging ayaktayken): ./scripts/staging-restore-rehearsal.sh [yedek_dizini]
#
# Senaryo — sunum günü "demo projesi yanlışlıkla silindi":
#   1. Demo projesine bir dosya yüklenir (dosya diskte de yedeklensin diye)
#   2. YEDEK: VT (pg_dump --clean) + yüklenen dosyalar (/app/uploads, tar)
#   3. KAZA: demo projesi silinir, yüklenen dosyalar diskten silinir
#   4. GERİ YÜKLEME: API durdurulur → VT geri yüklenir → API başlatılır → dosyalar geri konur
#   5. DOĞRULAMA: tablo sayıları ve içerik özeti yedektekiyle birebir aynı; rapor %40;
#      dosya indirilir ve içeriği aynı
# Geri yükleme süresi (RTO) ölçülüp yazdırılır. Yedekler database/backups/ altına yazılır (.gitignore'da).
# =============================================================================
set -euo pipefail

BACKUP_DIR="${1:-database/backups}"
STAMP=$(date +"%Y%m%d_%H%M%S")
DB_FILE="${BACKUP_DIR}/staging_${STAMP}.sql"
UP_FILE="${BACKUP_DIR}/staging_uploads_${STAMP}.tar"

COMPOSE=(docker compose -f docker-compose.staging.yml)
WEB=http://localhost:3001
DB_CONTAINER=sektech-staging-db
API_CONTAINER=sektech-staging-server
PSQL=(docker exec -i "${DB_CONTAINER}" psql -U staging_admin -d sektech_staging -v ON_ERROR_STOP=1 -q -At)

step() { echo; echo "▶ $*"; }
fail() { echo "❌ $*" >&2; exit 1; }
json() { node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const v=($1)(JSON.parse(s));console.log(typeof v==='object'?JSON.stringify(v):v)})"; }
login() {
  curl -fsS -X POST "${WEB}/api/auth/login" -H 'Content-Type: application/json' \
    -d '{"email":"hakan@sektech.com","password":"Password123!"}' | json 'b=>b.data.token'
}

# Tablo başına satır sayısı + içerik özeti (md5). Geri yükleme sonrası birebir aynı olmalı.
SNAPSHOT_SQL="
SELECT string_agg(t || '=' || n || ':' || h, ' ' ORDER BY t) FROM (
  SELECT 'users' t, count(*) n, md5(coalesce(string_agg(id || email || coalesce(role_id::text, ''), ',' ORDER BY id), '')) h FROM users
  UNION ALL SELECT 'projects', count(*), md5(coalesce(string_agg(id || name, ',' ORDER BY id), '')) FROM projects
  UNION ALL SELECT 'project_members', count(*), md5(coalesce(string_agg(project_id || '-' || user_id, ',' ORDER BY project_id, user_id), '')) FROM project_members
  UNION ALL SELECT 'tasks', count(*), md5(coalesce(string_agg(id || title || status || coalesce(end_date::text, ''), ',' ORDER BY id), '')) FROM tasks
  UNION ALL SELECT 'task_status_history', count(*), md5(coalesce(string_agg(id || new_status || changed_at::text, ',' ORDER BY id), '')) FROM task_status_history
  UNION ALL SELECT 'comments', count(*), md5(coalesce(string_agg(id || content, ',' ORDER BY id), '')) FROM comments
  UNION ALL SELECT 'files', count(*), md5(coalesce(string_agg(id || name || storage_path, ',' ORDER BY id), '')) FROM files
) s;"
snapshot() { "${PSQL[@]}" -c "${SNAPSHOT_SQL}"; }
demo_id() { "${PSQL[@]}" -c "SELECT id FROM projects WHERE name = 'Etkinlik Sitesi'"; }

mkdir -p "${BACKUP_DIR}"
echo "=============================================="
echo "🧯 SEK TECH Staging Geri Yükleme Provası"
echo "=============================================="

step "0/5 Ön koşul: staging ayakta ve demo projesi var"
curl -fsS "${WEB}/api/health" | grep -q '"database":"up"' || fail "Staging ayakta değil. Önce ./scripts/staging-deploy.sh"
PID=$(demo_id)
[ -n "${PID}" ] || fail "Demo projesi yok. Önce ./scripts/staging-deploy.sh (demo verisiyle)"
TOKEN=$(login)
AUTH=(-H "Authorization: Bearer ${TOKEN}")

step "1/5 Demo projesine dosya yükleniyor"
SAMPLE=$(mktemp)
printf '%%PDF-1.4\n%% SEK TECH geri yukleme provasi %s\n%%%%EOF\n' "${STAMP}" > "${SAMPLE}"
FID=$(curl -fsS "${AUTH[@]}" -F "file=@${SAMPLE};filename=Prova Belgesi.pdf;type=application/pdf" \
  "${WEB}/api/projects/${PID}/files" | json 'b=>b.data.id')
SAMPLE_MD5=$(md5sum < "${SAMPLE}" | cut -d' ' -f1)
echo "✅ Dosya #${FID} yüklendi (md5 ${SAMPLE_MD5})"

step "2/5 Yedek alınıyor"
BEFORE=$(snapshot)
docker exec "${DB_CONTAINER}" pg_dump -U staging_admin -d sektech_staging \
  --clean --if-exists --no-owner --no-privileges > "${DB_FILE}"
docker exec "${API_CONTAINER}" tar -C /app/uploads -cf - . > "${UP_FILE}"
echo "✅ VT yedeği: ${DB_FILE} ($(du -h "${DB_FILE}" | cut -f1))"
echo "✅ Dosya yedeği: ${UP_FILE} ($(tar -tf "${UP_FILE}" | grep -vc '/$') dosya)"
echo "   Durum: ${BEFORE}"

step "3/5 Kaza: demo projesi ve yüklenen dosyalar siliniyor"
curl -fsS -o /dev/null -X DELETE "${AUTH[@]}" "${WEB}/api/projects/${PID}"
docker exec "${API_CONTAINER}" sh -c 'find /app/uploads -type f -exec rm -f {} +'
[ -z "$(demo_id)" ] || fail "Demo projesi silinemedi"
CODE=$(curl -s -o /dev/null -w '%{http_code}' "${AUTH[@]}" "${WEB}/api/projects/${PID}/reports/progress")
[ "${CODE}" = "404" ] || fail "Silinen projenin raporu 404 dönmeliydi, ${CODE} döndü"
[ "$(snapshot)" != "${BEFORE}" ] || fail "Kaza sonrası durum değişmedi"
echo "✅ Demo projesi yok (rapor 404), yüklenen dosyalar silindi"

step "4/5 Geri yükleme"
T0=$(date +%s)
"${COMPOSE[@]}" stop staging-server >/dev/null # bakım: geri yükleme sırasında yazma olmasın
"${PSQL[@]}" < "${DB_FILE}" > /dev/null
"${COMPOSE[@]}" start staging-server >/dev/null
"${COMPOSE[@]}" up -d --wait --wait-timeout 120 staging-server >/dev/null
docker exec -i "${API_CONTAINER}" tar -C /app/uploads -xf - < "${UP_FILE}"
RTO=$(( $(date +%s) - T0 ))
echo "✅ VT ve dosyalar geri yüklendi, API yeniden ayakta (süre: ${RTO} sn)"

step "5/5 Doğrulama"
AFTER=$(snapshot)
[ "${AFTER}" = "${BEFORE}" ] || fail "Geri yüklenen veri yedekle aynı değil:
  önce:  ${BEFORE}
  sonra: ${AFTER}"
echo "✅ 7 tablonun satır sayıları ve içerik özetleri yedekle birebir aynı"
TOKEN=$(login)
AUTH=(-H "Authorization: Bearer ${TOKEN}")
SUMMARY=$(curl -fsS "${AUTH[@]}" "${WEB}/api/projects/${PID}/reports/progress" \
  | json 'b=>[b.data.total,b.data.completion_rate,b.data.overdue].join("/")')
[ "${SUMMARY}" = "10/40/3" ] || fail "Demo raporu beklenenden farklı: ${SUMMARY} (beklenen 10/40/3)"
echo "✅ Demo projesi #${PID} geri geldi: 10 görev, %40, 3 geciken"
GOT_MD5=$(curl -fsS "${AUTH[@]}" "${WEB}/api/files/${FID}/download" | md5sum | cut -d' ' -f1)
[ "${GOT_MD5}" = "${SAMPLE_MD5}" ] || fail "İndirilen dosya yüklenenle aynı değil"
echo "✅ Dosya #${FID} indirildi, içerik aynı (md5 ${GOT_MD5})"
rm -f "${SAMPLE}"

echo
echo "🎉 Geri yükleme provası başarılı. Geri yükleme süresi: ${RTO} sn"
echo "   Yedekler: ${DB_FILE}, ${UP_FILE}"
