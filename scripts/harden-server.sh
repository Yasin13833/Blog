#!/usr/bin/env bash
# Server hardening: SSH keys only, firewall, fail2ban, auto updates, strict permissions.
# Run as root on the server: bash harden-server.sh
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive

echo "== packages =="
apt-get update -qq
apt-get install -y -qq ufw fail2ban unattended-upgrades ca-certificates curl

echo "== sshd (keys only) =="
cat > /etc/ssh/sshd_config.d/99-hardening.conf <<'EOF'
PermitRootLogin prohibit-password
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitEmptyPasswords no
MaxAuthTries 3
MaxSessions 5
X11Forwarding no
AllowAgentForwarding no
ClientAliveInterval 120
ClientAliveCountMax 2
LoginGraceTime 30
EOF
# cloud-init drop-in re-enables passwords and wins over the main config.
sed -i 's/^[[:space:]]*PasswordAuthentication[[:space:]]*yes/PasswordAuthentication no/' /etc/ssh/sshd_config.d/50-cloud-init.conf 2>/dev/null || true
sshd -t
systemctl reload ssh
grep -hE '^(PasswordAuthentication|PermitRootLogin|MaxAuthTries)' /etc/ssh/sshd_config /etc/ssh/sshd_config.d/*.conf 2>/dev/null | sort -u

echo "== firewall =="
ufw --force reset >/dev/null
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp  comment 'ssh'
ufw allow 80/tcp  comment 'http'
ufw allow 443/tcp comment 'https'
ufw allow 443/udp comment 'http3'
ufw --force enable
ufw status verbose

echo "== fail2ban =="
cat > /etc/fail2ban/jail.local <<'EOF'
[DEFAULT]
backend = systemd
bantime = 1h
findtime = 10m
maxretry = 4

[sshd]
enabled = true
EOF
systemctl enable --now fail2ban >/dev/null
sleep 1
fail2ban-client status sshd || true

echo "== auto security updates =="
cat > /etc/apt/apt.conf.d/20auto-upgrades <<'EOF'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF
systemctl enable --now unattended-upgrades >/dev/null

echo "== /opt/blog permissions =="
chown -R root:root /opt/blog
find /opt/blog -type d -exec chmod 755 {} +
find /opt/blog -type f -exec chmod 644 {} +
chmod 600 /opt/blog/.env
chmod 755 /opt/blog/deploy.sh
chmod 600 /var/log/blog-deploy.log 2>/dev/null || true
ls -la /opt/blog

echo "== uploads (Public) permissions =="
DATA=/var/lib/docker/volumes/blog_uploads/_data
if [ -d "$DATA" ]; then
  chown -R 1000:1000 "$DATA"
  find "$DATA" -type d -exec chmod 755 {} +
  find "$DATA" -type f -exec chmod 644 {} +
  # remove anything that is not an allowed media file
  find "$DATA" -maxdepth 1 -type f ! -iregex '.*\.\(jpe?g\|png\|webp\|avif\|pdf\)' -print -delete
  ls -ld "$DATA"
  stat -c '%a %U:%G %n' "$DATA"
else
  echo "uploads volume not found, skip"
fi

echo "== done =="
