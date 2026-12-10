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

### 4.1 Log in to GHCR on the server (private images)

Make a token on GitHub (Settings → Developer settings → Tokens) with `read:packages`
and access to this repository. Then on the server:

```bash
echo 'YOUR_TOKEN' | docker login ghcr.io -u YOUR_GITHUB_USER --password-stdin
```

Or make the three packages public: package page → Package settings → Change visibility.
After that the server needs no token.

### 4.2 Install the pull deploy

GitHub Actions cannot open an SSH session to many Iranian servers, because the host
blocks port 22 from other countries. So the server pulls instead of GitHub pushing.

```bash
install -m 755 /opt/blog/deploy.sh /opt/blog/deploy.sh
( crontab -l 2>/dev/null | grep -v deploy.sh; echo '*/2 * * * * /opt/blog/deploy.sh' ) | crontab -
crontab -l
```

The first `/opt/blog/deploy.sh` must exist. Copy `scripts/deploy-server.sh` from this
repository to `/opt/blog/deploy.sh`.

Every 2 minutes the script:

1. downloads `docker-compose.yml` and `Caddyfile` from the `main` branch,
2. runs `docker compose pull`,
3. restarts only what changed,
4. stays quiet when nothing changed.

It writes to `/var/log/blog-deploy.log`. Your `.env` is never touched.

There are no GitHub secrets to add for the deploy.

## 5. GitHub Actions

`.github/workflows/ci-cd.yml` runs on every push:

1. `test` – installs the three apps, builds Front and Dashboard, checks the Back syntax.
2. `docker` – builds three images and pushes them to GHCR with layer cache.

Then the server picks up the new `:latest` images within 2 minutes.

From your computer, a deploy is only this:

```bash
git push origin main
```

## 6. First start and admin user

Create the first admin once the API container is healthy:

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
