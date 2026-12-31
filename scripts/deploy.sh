#!/usr/bin/env bash
# Builds the website on the server and publishes the finished files to public_html.
#   bash scripts/deploy.sh          hidden from search engines
#   bash scripts/deploy.sh live     visible to search engines
# Only public_html of this one website changes. The previous version is saved first.
set -euo pipefail

SITE_HOME="${SITE_HOME:-/home/simex.com.sy}"
WEB="$SITE_HOME/public_html"
BACKUPS="$SITE_HOME/site-backups"
stop() { echo "STOPPED: $*" >&2; exit 1; }

cd "$(dirname "$0")/.."
case "${1:-}" in ""|live) ;; *) stop "use no option, or: live" ;; esac
[ -d "$WEB" ] && [ ! -L "$WEB" ] || stop "$WEB was not found."
case "$PWD/" in "$(realpath "$WEB")"/*) stop "the source code must not be inside public_html." ;; esac
command -v rsync >/dev/null || stop "rsync is missing. Run: dnf install -y rsync"
command -v node >/dev/null || stop "Node.js is missing."
node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>20||(a===20&&b>=9)?0:1)' \
  || stop "Node.js $(node -v) is too old; 20.9 or newer is needed."

# Build first: if this fails, the website is left as it was.
export NEXT_TELEMETRY_DISABLED=1
npm ci --no-audit --no-fund
rm -rf out
node scripts/package.mjs ${1:+"$1"} --no-zip
[ -s out/index.html ] && [ -s out/ar/index.html ] && [ -s out/contact.php ] || stop "the build is incomplete. Nothing was published."

mkdir -p "$BACKUPS"
chmod 700 "$BACKUPS"
BACKUP="$BACKUPS/public_html-$(date +%Y%m%d-%H%M%S).tar.gz"
tar -czf "$BACKUP" -C "$SITE_HOME" public_html

# New files go in before old ones are removed. .well-known is used to renew the HTTPS certificate.
OWNER="$(stat -c %U:%G "$WEB")"
rsync -r --checksum --chmod=D755,F644 --delete-after --exclude=/.well-known out/ "$WEB/"
if [ "$(id -u)" = 0 ]; then find "$WEB" -mindepth 1 -exec chown -h "$(stat -c %U "$WEB")": {} +; fi

echo
echo "PUBLISHED to $WEB (owner of the folder: $OWNER)"
echo "Search engines: $([ "${1:-}" = live ] && echo allowed || echo blocked)"
echo "Previous version saved as: $BACKUP"
