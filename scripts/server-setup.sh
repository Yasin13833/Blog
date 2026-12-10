#!/usr/bin/env bash
# Prepare a fresh Ubuntu/Debian server for the Blog stack.
# Run it on the server as a sudo user:  sudo bash server-setup.sh
set -euo pipefail

APP_DIR="/opt/blog"

if [ "$(id -u)" -ne 0 ]; then
  echo "Run this script with sudo." >&2
  exit 1
fi

echo "==> Installing Docker Engine and the Compose plugin"
apt-get update -qq
apt-get install -y -qq ca-certificates curl git ufw
curl -fsSL https://get.docker.com | sh

echo "==> Allowing SSH, HTTP and HTTPS through the firewall"
ufw allow OpenSSH >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw allow 443/udp >/dev/null
ufw --force enable >/dev/null

echo "==> Creating $APP_DIR"
mkdir -p "$APP_DIR"
chown 1000:1000 "$APP_DIR" || true

cat <<'EOF'

Next steps:
1. Copy .env.example to /opt/blog/.env on the server and fill in every value.
2. Point the DNS A records of SITE_DOMAIN and ADMIN_DOMAIN to this server.
3. Let the deploy user use docker without sudo (log out and back in):
     usermod -aG docker <deploy-user>
4. Push to main on GitHub. The GitHub Actions workflow builds and deploys.

EOF
