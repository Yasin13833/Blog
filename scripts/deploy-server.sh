#!/usr/bin/env bash
# Pull-based deploy. The server fetches the config and images from GitHub.
# GitHub Actions cannot open an SSH session to this server, so the server pulls.
set -uo pipefail

APP_DIR="${APP_DIR:-/opt/blog}"
REPO_RAW="${REPO_RAW:-https://raw.githubusercontent.com/Yasin13833/Blog/main}"
LOG_FILE="${LOG_FILE:-/var/log/blog-deploy.log}"

cd "$APP_DIR" || exit 1

{
  echo "=== $(date -Is) deploy start"

  tmp="$(mktemp -d)"
  caddy_changed=0
  if curl -fsS -o "$tmp/docker-compose.yml" "$REPO_RAW/docker-compose.yml" \
    && curl -fsS -o "$tmp/Caddyfile" "$REPO_RAW/Caddyfile"; then
    if cmp -s "$tmp/docker-compose.yml" docker-compose.yml && cmp -s "$tmp/Caddyfile" Caddyfile; then
      echo "config unchanged"
    else
      cmp -s "$tmp/Caddyfile" Caddyfile || caddy_changed=1
      cp "$tmp/docker-compose.yml" docker-compose.yml
      cp "$tmp/Caddyfile" Caddyfile
      echo "config updated"
    fi
  else
    echo "cannot fetch config from GitHub, keep the local copy"
  fi
  rm -rf "$tmp"

  docker compose pull --quiet
  docker compose up -d --remove-orphans

  # Caddy reads its config once at start, so a new Caddyfile needs a reload.
  if [ "$caddy_changed" = 1 ]; then
    if docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile; then
      echo "caddy reloaded"
    else
      echo "caddy reload failed, restarting"
      docker compose restart caddy
    fi
  fi
  docker image prune -f >/dev/null
  docker compose ps --format 'table {{.Service}}\t{{.Status}}'

  echo "=== $(date -Is) deploy done"
} >>"$LOG_FILE" 2>&1
