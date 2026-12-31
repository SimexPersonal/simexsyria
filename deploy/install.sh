#!/usr/bin/env bash
# Installs or updates the SIMEX Trading Group Syria website on a CyberPanel server.
#   bash install.sh          hidden from search engines (use this first)
#   bash install.sh live     visible to search engines
# Run as root, either from a Git clone (installs the latest commit) or from a folder
# that holds simex-syria-site.tar.gz.
# It does not change CyberPanel, OpenLiteSpeed or any other website.
set -euo pipefail

DOMAIN="${DOMAIN:-simex.com.sy}"
PORT="${PORT:-3100}"
SERVICE=simexsyria
HOME_DIR="/home/$DOMAIN"
APP="$HOME_DIR/simex-app"
ENV_FILE="/etc/$SERVICE.env"
HERE="$(cd "$(dirname "$0")" && pwd)"
PACKAGE="$HERE/simex-syria-site.tar.gz"
stop() { echo "STOPPED: $*" >&2; exit 1; }

[ "$(id -u)" = 0 ] || stop "run this as root."
if [ -f "$HERE/../package.json" ] && git -C "$HERE/.." rev-parse --verify -q HEAD >/dev/null; then
  PACKAGE="$(mktemp --suffix=.tar.gz)"
  trap 'rm -f "$PACKAGE"' EXIT
  git -C "$HERE/.." archive --format=tar.gz -o "$PACKAGE" HEAD
  echo "Installing commit $(git -C "$HERE/.." log -1 --format='%h %s')"
fi
[ -f "$PACKAGE" ] || stop "simex-syria-site.tar.gz must be in the same folder as this script."
[ -d "$HOME_DIR/public_html" ] || stop "create the website $DOMAIN in CyberPanel first."
OWNER="$(stat -c %U "$HOME_DIR/public_html")"
[ "$OWNER" != root ] && [ "$OWNER" != nobody ] || stop "unexpected owner '$OWNER' of public_html."

command -v node >/dev/null || stop "Node.js is not installed. See step 3 of the guide."
node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>20||(a===20&&b>=9)?0:1)' \
  || stop "Node.js $(node -v) is too old; 20.9 or newer is needed. Other sites may use it, so it was not changed."
if ! systemctl is-active --quiet "$SERVICE" && ss -ltnH "sport = :$PORT" | grep -q .; then
  stop "port $PORT is already used by another program. Run again with PORT=3101 in front."
fi

SITE_URL=""
[ "${1:-}" = live ] && SITE_URL="https://$DOMAIN"

RELEASE="$APP/releases/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$RELEASE"
tar -xzf "$PACKAGE" -C "$RELEASE" --no-same-owner
chown -R "$OWNER": "$APP"
as_owner() { (cd "$RELEASE" && sudo -u "$OWNER" env HOME="$APP" NEXT_TELEMETRY_DISABLED=1 "$@"); }
as_owner npm ci --no-audit --no-fund
if [ -n "$SITE_URL" ]; then as_owner NEXT_PUBLIC_SITE_URL="$SITE_URL" npm run build; else as_owner npm run build; fi

[ -f "$ENV_FILE" ] || printf '# Address that receives contact form messages. Keep it private.\n#CONTACT_WEBHOOK_URL=\n' > "$ENV_FILE"
chmod 600 "$ENV_FILE"

cat > "/etc/systemd/system/$SERVICE.service" <<UNIT
[Unit]
Description=SIMEX Trading Group Syria website
After=network.target

[Service]
User=$OWNER
WorkingDirectory=$APP/current
EnvironmentFile=$ENV_FILE
Environment=NODE_ENV=production
ExecStart=$(command -v node) node_modules/next/dist/bin/next start -H 127.0.0.1 -p $PORT
Restart=always
RestartSec=3
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
UNIT

PREVIOUS="$(readlink "$APP/current" || true)"
ln -sfn "$RELEASE" "$APP/current"
systemctl daemon-reload
systemctl enable --quiet "$SERVICE"
systemctl restart "$SERVICE"

for _ in $(seq 20); do
  if curl -fs -o /dev/null "http://127.0.0.1:$PORT/ar"; then
    echo "OK: the site is running privately on 127.0.0.1:$PORT ($([ -n "$SITE_URL" ] && echo "visible to" || echo "hidden from") search engines)."
    exit 0
  fi
  sleep 1
done
if [ -n "$PREVIOUS" ]; then ln -sfn "$PREVIOUS" "$APP/current"; systemctl restart "$SERVICE"; echo "The previous version was put back." >&2; fi
stop "the site did not start. See: journalctl -u $SERVICE -n 50"
