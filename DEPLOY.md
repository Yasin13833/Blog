# Deploy to a server

## What you get

```
Internet (80/443)
   │
  Caddy  ── HTTPS certificates, HTTP/2, HTTP/3, compression
   ├── SITE_DOMAIN  → front (nginx + React build)
   └── ADMIN_DOMAIN → dashboard (nginx + React build)
                          │  /api and /upload
                          └── api (Node.js, port 5000, internal only)
                                 └── mongo (internal only, named volume)
```

Only Caddy has open ports. The API, the websites and MongoDB talk on a private Docker network.
The browser calls `/api` on the same domain, so there is no CORS problem.

## 1. Server

Ubuntu 22.04/24.04, 2 GB RAM or more, with a sudo user.

```bash
scp scripts/server-setup.sh you@YOUR_SERVER:/tmp/
ssh you@YOUR_SERVER 'sudo bash /tmp/server-setup.sh'
```

Log out and log in again, so `docker` works without sudo.

## 2. DNS

Add two A records that point to the server IP:

| Name | Type | Value |
|---|---|---|
| `SITE_DOMAIN` | A | server IP |
| `ADMIN_DOMAIN` | A | server IP |

Caddy asks Let's Encrypt for the certificates on the first start. Keep port 80 and 443 open.

## 3. Environment file on the server

```bash
ssh you@YOUR_SERVER
cd /opt/blog
cp .env.example .env      # or edit by hand
nano .env
```

Set at minimum: `SITE_DOMAIN`, `ADMIN_DOMAIN`, `ACME_EMAIL`, `JWT_SECRET` (32+ random characters),
`CORS_ORIGINS`, `SEED_ADMIN_PASSWORD`, `GHCR_OWNER`.

Make a secret:

```bash
openssl rand -hex 32
```

## 4. GitHub settings

### 4.1 Make a deploy key (on your own computer, not on the server)

```bash
ssh-keygen -t ed25519 -C "github-deploy" -f ~/.ssh/blog_deploy -N ""
```

Copy the public key to the server, so the deploy user can log in with it:

```bash
ssh-copy-id -i ~/.ssh/blog_deploy.pub you@YOUR_SERVER
```

Check it works:

```bash
ssh -i ~/.ssh/blog_deploy you@YOUR_SERVER 'docker ps'
```

If `docker ps` says permission denied, run `sudo usermod -aG docker you` on the server, then log out and in again.

### 4.2 Add the secrets in GitHub

Repository → Settings → Secrets and variables → Actions.

Secrets:

| Name | Value |
|---|---|
| `SSH_HOST` | server IP or host name |
| `SSH_USER` | deploy user |
| `SSH_PORT` | SSH port, or leave empty for 22 |
| `SSH_KEY` | content of `~/.ssh/blog_deploy` (the private key) |

Variable (Settings → Variables → Actions): `SITE_DOMAIN` = your public domain.

The `GITHUB_TOKEN` is made by GitHub for each run. You do not add it.

### 4.3 Make the images pullable

GHCR packages are private by default. Either:

- open each package page → Package settings → Change visibility → Public, or
- keep them private. The deploy job logs in to GHCR with `GITHUB_TOKEN` before the pull.

The second way works only if the server can log in. The workflow already does that step.

## 5. GitHub Actions

`.github/workflows/ci-cd.yml` runs on every push:

1. `test` – installs the three apps, builds Front and Dashboard, checks the Back syntax.
2. `docker` – builds three images and pushes them to GHCR with layer cache.
3. `deploy` (main only) – copies `docker-compose.yml` and `Caddyfile` to `/opt/blog`,
   pulls the new images, restarts the containers, prunes old images, then calls
   `https://SITE_DOMAIN/api/health`.

The `.env` on the server is never overwritten.

## 6. First start and admin user

Wait for the deploy job to pass, then create the first admin:

```bash
ssh you@YOUR_SERVER
cd /opt/blog
docker compose exec api node Scripts/seed.js
```

Log in at `https://ADMIN_DOMAIN`.

## 7. Day-to-day commands (in /opt/blog)

```bash
docker compose ps                 # status and health
docker compose logs -f api        # API log
docker compose logs -f caddy      # proxy and certificate log
docker compose restart api        # restart one service
docker compose down               # stop (data stays in the volumes)
```

## 8. Backup

MongoDB data lives in the `mongo_data` volume, uploaded files in the `uploads` volume.

```bash
mkdir -p /opt/backup
docker run --rm -v blog_mongo_data:/data -v /opt/backup:/backup alpine \
  tar czf /backup/mongo-$(date +%F).tar.gz -C /data .
docker run --rm -v blog_uploads:/data -v /opt/backup:/backup alpine \
  tar czf /backup/uploads-$(date +%F).tar.gz -C /data .
```

## 9. Performance notes

- Front and Dashboard are static files, served by nginx with a one-year cache on `/assets`
  and `no-cache` on `index.html`.
- Caddy compresses with zstd and gzip and speaks HTTP/3.
- The API runs as a non-root user in a slim image with only production dependencies.
- Images are built once in CI and pulled on the server, so the server does not compile anything.
- Docker log files are limited to 3 × 10 MB per container.
- Add more API workers by scaling: `docker compose up -d --scale api=2`
  (remove the fixed `api` upstream first, or put Caddy in front of the replicas).
