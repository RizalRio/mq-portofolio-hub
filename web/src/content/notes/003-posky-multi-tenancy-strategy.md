---
title: "Multi-Tenancy Strategy: Shared Schema"
type: "adr"
date: 2026-08-23
summary: "Memilih Shared Schema dengan tenant_id (UUID) dan Laravel Global Scopes untuk isolasi data UMKM yang hemat biaya dan cepat dieksekusi."
tags: ["multi-tenancy", "postgresql", "laravel", "saas"]
project: "WebifyLab Posky"
adrId: "ADR-003"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

WebifyLab Posky adalah SaaS POS dan analitik bisnis untuk UMKM. Data antar tenant (UMKM) wajib terisolasi dengan aman.

Ada 3 strategi umum:
1. **Database-per-Tenant:** Isolasi fisik penuh.
2. **Schema-per-Tenant:** Satu database, beda schema PostgreSQL.
3. **Shared Schema:** Satu database, satu schema, dipisahkan kolom `tenant_id`.

Mengingat timeline MVP 8 minggu dan target pengguna adalah UMKM, dibutuhkan pendekatan yang cepat dieksekusi dan hemat biaya infrastruktur.

## Decision

Menggunakan **Shared Schema** dengan kolom `tenant_id` (UUID) di setiap tabel tenant, serta menerapkan **Laravel Global Scopes** untuk memaksa isolasi data di level ORM.

## Consequences

- **Positif:** Biaya infrastruktur rendah (cukup 1 instance PostgreSQL), migrasi skema dijalankan sekali saja, dan query lintas tenant untuk Super Admin sangat mudah.
- **Negatif:** Risiko kebocoran data (*cross-tenant leakage*) meningkat apabila developer lupa memasang scope pada raw query; ukuran tabel akan membesar seiring bertambahnya tenant dan kelak memerlukan *partitioning*.
