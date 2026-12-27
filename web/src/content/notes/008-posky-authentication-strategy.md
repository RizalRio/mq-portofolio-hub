---
title: "Strategi Autentikasi dengan Laravel Sanctum"
type: "adr"
date: 2026-08-23
summary: "Menggunakan Laravel Sanctum dalam dua mode (cookie SPA untuk Next.js dan scoped PAT untuk worker) tanpa kompleksitas OAuth2 penuh."
tags: ["auth", "security", "laravel", "sanctum"]
project: "WebifyLab Posky"
adrId: "ADR-008"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

Sistem memiliki 2 jenis klien: **Next.js web app** (first-party SPA untuk kasir/admin) dan **Python AI worker** yang mengakses API/data. Opsi di ekosistem Laravel mencakup Passport (OAuth2 penuh), Sanctum, atau JWT pihak ketiga.

## Decision

Memilih **Laravel Sanctum** dengan dua mode:
- **SPA Authentication** berbasis cookie first-party untuk Next.js.
- **Personal Access Token (PAT)** dengan *ability scoping* terbatas untuk worker Python dan integrasi internal.

## Consequences

- **Positif:** Ringan tanpa overhead server OAuth2, proteksi CSRF bawaan untuk SPA, pembatasan scope token per klien (misal `read:transactions`), dan dukungan resmi ekosistem Laravel.
- **Negatif:** Mode cookie bersifat stateful (memerlukan Redis session store) dan PAT membutuhkan mekanisme pembersihan token kedaluwarsa.
- **Mitigasi:** Gunakan Redis sebagai session driver, jadwalkan `sanctum:prune-expired`, dan simpan token worker melalui environment variable.
