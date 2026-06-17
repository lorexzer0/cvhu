# TODO

Deferred work from the analytics + SEO phases (phases 9–10). Nothing here
blocks the app from building or running; these are VPS-side ops and follow-ups.

## Analytics — VPS-side (Apache)

The app already emits an anonymous beacon to `/_e/<event>` (PDF download, sample
load). It's a harmless no-op until the proxy + reporting below exist. Server
runs **Apache** (old VPS), not Caddy/nginx.

- [ ] **GoAccess for visit counts** — reads the existing Apache access log, no
      vhost change needed:
      ```bash
      # path: Debian/Ubuntu /var/log/apache2/access.log · RHEL /var/log/httpd/access_log
      goaccess /var/log/apache2/access.log* \
        --log-format=COMBINED --anonymize-ip \
        -o /var/www/cvhu-stats/index.html --process-and-exit
      ```
      Install: `apt install goaccess` / `yum install goaccess` (EPEL on old RHEL).
- [ ] **Event endpoint** — add to the `cvhu.hu` vhost, *before* the catch-all
      `ProxyPass /` (needs mod_proxy, mod_proxy_http, mod_rewrite):
      ```apache
      ProxyPass     /_e/  !
      RewriteEngine On
      RewriteRule   "^/_e/" - [R=204,L]
      ```
      Old-Apache fallback: drop the RewriteRule; `ProxyPass /_e/ !` alone yields a
      cheap 404 that GoAccess counts the same. (sendBeacon ignores the response.)
- [ ] **Automate + protect the report** — nightly cron regenerates the static
      HTML; lock it behind basic-auth (`htpasswd` + `<Directory>` Require valid-user).
- [ ] **GDPR retention** — `--anonymize-ip` only anonymizes the report; raw IPs
      sit in the Apache log. Keep logrotate retention short (7–14 days).
- [ ] (Optional) Self-hosted **Umami** if charts/retention are wanted later —
      adds a container + Postgres. Start with GoAccess; only add if outgrown.

## Docs

- [ ] Add the **Apache variant** to `docs/phase-9-analytics.md` (currently only
      documents Caddy/nginx).

## Deploy

- This repo does **not** auto-deploy (confirmed: no CI, no GitHub Actions, no
  webhooks, no deploy keys). Production is updated manually on the VPS per
  `docs/phase-8-docker.md`: `git pull && docker compose up -d --build`.
- [ ] (Optional) If hands-off deploys are wanted, add a systemd timer or a
      webhook-driven deploy unit so the mechanism lives in-repo instead of being
      hand-configured on the box.

## SEO — optional follow-ups

On-page/technical SEO is done (metadataBase, OG image, JSON-LD, canonicals,
per-template/per-sample detail routes, sitemap, manifest). Remaining are
content/strategy, not code:

- [ ] Off-page / backlinks (out of scope for the codebase).
- [ ] English UI + `hreflang` — deferred to the Phase 5+ stretch goal.
- [ ] Richer per-template copy on the `/sablonok/[id]` pages if thin-content
      ever becomes an issue.
