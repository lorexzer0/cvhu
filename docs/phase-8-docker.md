# Phase 8 — Docker image for VPS deployment

**Goal:** A self-contained, production-grade Docker image that runs the app on the user's VPS with one command.

## What ships

- `next.config.ts` with `output: "standalone"` so Next.js produces a self-contained server bundle (`.next/standalone/server.js`) with only the dependencies that are actually used at runtime. Result: tiny final image.
- `Dockerfile` — multi-stage build:
  1. `deps` — `npm ci` against `package.json` + `package-lock.json` only, so this layer caches across code changes.
  2. `builder` — copies the rest of the repo and runs `npm run build`.
  3. `runner` — Alpine + Node 22, copies only the standalone bundle, `.next/static`, and `public/` (which contains the self-hosted Inter fonts). Runs as non-root user `nextjs (1001:1001)`. Has a HEALTHCHECK that hits `/` via Node's fetch.
- `.dockerignore` — excludes `node_modules`, `.next`, `.git`, docs, license, playwright artifacts, IDE files, etc.
- `docker-compose.yml` — opinionated single-service definition mapping host `3001 → container 3000`.

## Port mapping

The user's VPS already has bindings on ports: 3000, 3030, 3050, 3456, 4318, 5050, 5432, 5433, 9000, 16686, 30001, 30003, 30004, 40000, 40001.

Default compose maps **host 3001 → container 3000**. Change the host side in `docker-compose.yml` if 3001 ever conflicts.

The container is configured with `HOSTNAME=0.0.0.0` and `PORT=3000` so it works behind any reverse proxy.

## Deploy on the VPS

```bash
# clone or pull the repo
git clone <your-remote> /opt/cvhu.hu
cd /opt/cvhu.hu

# build and run
docker compose up -d --build

# verify
curl -I http://127.0.0.1:3001/
```

The container restarts automatically (`restart: unless-stopped`).

## Behind a reverse proxy (Caddy / nginx)

Point your reverse proxy for `cvhu.hu` to `127.0.0.1:3001`. Example Caddy block:

```caddyfile
cvhu.hu {
  reverse_proxy 127.0.0.1:3001
}
```

Example nginx server block:

```nginx
server {
  listen 80;
  server_name cvhu.hu;
  location / {
    proxy_pass http://127.0.0.1:3001;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

## Updating

```bash
cd /opt/cvhu.hu
git pull
docker compose up -d --build
```

The `deps` layer caches on `package-lock.json`, so subsequent builds skip `npm ci` unless dependencies actually changed.

## Image size expectations

A `node:22-alpine` base + the standalone bundle + static + fonts is typically ~180–230 MB. The Inter TTF fonts in `public/fonts/` alone are ~1.2 MB.

## Local testing

```bash
docker compose build
docker compose up
# visit http://localhost:3001
docker compose down
```

## Notes / caveats

- The app is fully client-side for the editor and PDF generation. The server only serves SSG'd HTML + static assets, so resource usage on the VPS is minimal.
- No environment variables are required for the app itself today. If we ever add any, document them here and reference them in `docker-compose.yml`.
- The HEALTHCHECK uses Node 22's built-in `fetch`, so no extra image dependencies (no `curl`/`wget`) are needed.
- If the VPS has a hard limit on outbound network at build time, prebuild the image elsewhere and use `docker save` / `docker load`.

## Done when

- `docker compose up --build` brings the app up healthy on host port 3001.
- The site loads at `http://<vps>:3001/` (or via reverse proxy at `https://cvhu.hu`).
- PDF download works inside the container (the standalone bundle ships the Inter TTFs from `public/fonts/`).
