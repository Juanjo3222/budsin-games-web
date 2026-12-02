#!/usr/bin/env bash
# Instala Budsin Data en el VPS (Ubuntu + Caddy). Ejecutar como root desde esta carpeta:  sudo bash install.sh
# Idempotente. No necesita dependencias: usa bun (ya instalado por Music/Chat) y su SQLite integrado.
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Ejecuta como root (sudo bash install.sh)"; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
caddyfile=/etc/caddy/Caddyfile
[ -x /usr/local/bin/bun ] || { echo "Falta bun: instala antes Budsin Music o Chat"; exit 1; }

id budsin-data >/dev/null 2>&1 || useradd --system --home-dir /var/lib/budsin-data --shell /usr/sbin/nologin budsin-data
install -d -o budsin-data -g budsin-data -m 0750 /var/lib/budsin-data
install -d -m 0755 /opt/budsin-data/app
cp -a "$here/app/." /opt/budsin-data/app/
rm -f /opt/budsin-data/app/lib/*.test.ts /opt/budsin-data/app/*.test.ts
install -m 0755 "$here/backup.sh" /opt/budsin-data/backup.sh
chown -R root:root /opt/budsin-data

install -m 0644 "$here/budsin-data.service" /etc/systemd/system/budsin-data.service
install -m 0644 "$here/budsin-data-backup.service" /etc/systemd/system/budsin-data-backup.service
install -m 0644 "$here/budsin-data-backup.timer" /etc/systemd/system/budsin-data-backup.timer
systemctl daemon-reload
systemctl enable budsin-data >/dev/null
systemctl enable --now budsin-data-backup.timer >/dev/null
systemctl restart budsin-data
for i in 1 2 3 4 5 6 7 8 9 10; do curl -fsS http://127.0.0.1:3106/api/data/health >/dev/null 2>&1 && break; sleep 1; done
curl -fsS http://127.0.0.1:3106/api/data/health >/dev/null || { echo "No arrancó: journalctl -u budsin-data -n 30"; exit 1; }

# --- Caddy: el bloque se añade justo después del de Budsin Chat (o del de Music); si ya existe, se actualiza en el sitio ---
backup="$caddyfile.bak.$(date +%Y%m%d%H%M%S)"
cp -a "$caddyfile" "$backup"
status=$(python3 - "$caddyfile" "$here/caddy-snippet.txt" <<'PY' || true
import re, sys
path, snippet = sys.argv[1], open(sys.argv[2]).read().rstrip("\n")
t = open(path).read()
def blk(name, route):
    return re.compile(r"^\t# Budsin " + name + r":[^\n]*\n\thandle " + route + r"[ \t]*\{\n.*?^\t\}\n", re.S | re.M)
data, chat, music = blk("Data", r"/api/data/\*"), blk("Chat", r"/api/chat/\*"), blk("Music", r"/api/music/\*")
if data.search(t):
    new = data.sub(lambda m: snippet + "\n", t, count=1)
elif chat.search(t):
    new = chat.sub(lambda m: m.group(0) + snippet + "\n", t, count=1)
elif music.search(t):
    new = music.sub(lambda m: m.group(0) + snippet + "\n", t, count=1)
else:
    print("NOANCHOR"); sys.exit(0)
if new == t: print("SAME")
else:
    open(path, "w").write(new); print("CHANGED")
PY
)
case "$status" in
  SAME) echo "Caddy ya tiene la ruta /api/data/* al día"; rm -f "$backup" ;;
  CHANGED)
    if caddy validate --config "$caddyfile" --adapter caddyfile >/dev/null 2>&1; then
      systemctl reload caddy; echo "Caddy actualizado (copia de seguridad: $backup)"
    else
      cp -a "$backup" "$caddyfile"; echo "El Caddyfile nuevo no valida; restaurado desde $backup. Nada cambió en Caddy."; exit 1
    fi ;;
  *) cp -a "$backup" "$caddyfile"; echo "No encuentro dónde insertar el bloque; añade a mano caddy-snippet.txt. Nada cambió."; exit 1 ;;
esac
sleep 1
curl -fsS http://127.0.0.1:3106/api/data/health && echo
systemctl is-active budsin-data
