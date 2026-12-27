---
title: "Multi-Tenant Routing via Subdomain"
type: "adr"
date: 2026-08-23
summary: "Memilih routing berbasis subdomain ({tenant}.domain) untuk isolasi cookie, kemudahan wildcard SSL, dan branding terpisah per UMKM."
tags: ["multi-tenancy", "routing", "security", "saas"]
project: "WebifyLab Posky"
adrId: "ADR-010"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

Setiap UMKM di platform SaaS membutuhkan ruang akses tersendiri. Tiga strategi umum yang dibandingkan adalah *path-based* (`/toko-a`), *subdomain* (`toko-a.webifylab.com`), dan *custom domain*.

## Decision

Memilih **subdomain-based routing** untuk MVP: format `{tenant_subdomain}.webifylab.com`, dengan aplikasi pusat (`app.webifylab.com`) untuk landing page dan super admin.

## Consequences

- **Positif:** Pemisahan visual dan identitas jelas per tenant, isolasi cookie per subdomain lebih aman, cukup 1 *wildcard SSL certificate* dan 1 wildcard DNS record, serta tetap membuka jalur upgrade ke *custom domain*.
- **Negatif:** Menambah konfigurasi CORS antara frontend dan backend lintas subdomain, serta memerlukan pendekatan khusus untuk pengujian subdomain di lingkungan lokal.
- **Mitigasi:** Konfigurasi CORS wildcard yang ketat, environment variable dinamis (`NEXT_PUBLIC_APP_DOMAIN`), dan domain loopback (`lvh.me` / `nip.io`) untuk pengujian lokal.
