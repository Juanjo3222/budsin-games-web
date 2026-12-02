#!/usr/bin/env bash
# Copia consistente de la base de datos de Budsin Data (la ejecuta un temporizador de systemd cada día).
# Guarda las últimas 14 copias en /var/backups/budsin-data. Para sacarlas del VPS, copia esa carpeta a otro sitio.
set -euo pipefail
src=/var/lib/budsin-data/data.sqlite
dst=/var/backups/budsin-data
install -d -m 0750 "$dst"
[ -f "$src" ] || exit 0
out="$dst/data-$(date +%Y%m%d-%H%M%S).sqlite"
python3 -I - "$src" "$out" <<'PY'
import sqlite3, sys
s = sqlite3.connect("file:" + sys.argv[1] + "?mode=ro", uri=True)
d = sqlite3.connect(sys.argv[2])
s.backup(d); d.close(); s.close()
PY
ls -1t "$dst"/data-*.sqlite | tail -n +15 | xargs -r rm -f
