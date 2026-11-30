#!/usr/bin/env bash
# Build frontend lalu unggah ke hosting bersama lease.najco.id.
# API dilayani PHP di public/api/ dan ikut ter-build ke dist/api/.
#
# Pemakaian:
#   cd frontend && npm run deploy
#   HOST=user@ip PORT=65002 TUJUAN=domains/najco.id/public_html/lease npm run deploy
#
# Butuh SSH key yang sudah terpasang di hPanel (tanpa password).

set -euo pipefail

HOST="${HOST:-u316399892@145.223.108.41}"
PORT="${PORT:-65002}"
# Path relatif terhadap home direktori hosting (bukan absolut).
TUJUAN="${TUJUAN:-domains/najco.id/public_html/lease}"

cd "$(dirname "$0")/.."

# Kunci SSH deploy (di luar git). Timpa lewat variabel KUNCI bila perlu.
AKAR_REPO="$(cd ../ && pwd)"
KUNCI="${KUNCI:-${AKAR_REPO}/deploy_keys/lease_najco_deploy}"

SSH_OPSI="-p ${PORT} -o StrictHostKeyChecking=accept-new"
if [ -f "$KUNCI" ]; then
  # rsync memecah nilai -e per spasi, jadi path berkunci (mis. folder proyek
  # yang mengandung spasi) harus dikutip satu agar tidak terpotong.
  SSH_OPSI="${SSH_OPSI} -i '${KUNCI}'"
fi

echo "→ Build frontend…"
npm run build

echo "→ Unggah dist/ ke ${HOST}:${TUJUAN}…"
rsync -az --delete \
  --exclude '.well-known/' \
  --exclude 'default.php' \
  -e "ssh ${SSH_OPSI}" \
  dist/ "${HOST}:${TUJUAN}/"

echo "→ Selesai. Buka https://lease.najco.id"
