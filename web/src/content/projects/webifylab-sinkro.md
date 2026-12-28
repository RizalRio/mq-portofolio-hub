---
title: "Sinkro: Multi-Tenant WFA Tracker & Attendance Blueprint"
role: "Product & Tech Lead"
period: "2026"
status: "Archived Blueprint"
summary: "Cetak biru produk Multi-Tenant SaaS untuk manajemen proyek, presensi WFA (GPS + selfie), dan otomatisasi weekly report dengan e-approval untuk tim kecil."
constraints:
  - "Isolasi multi-tenant ketat via tenant_id dengan kemampuan Tenant Switcher"
  - "Desain mobile-first karena mayoritas check-in dan pelaporan dilakukan lewat ponsel"
  - "Target TTFB < 200ms dan penyimpanan selfie di Object Storage (MinIO/R2), bukan database"
stack: ["Golang (Gin/Fiber)", "Next.js", "PostgreSQL", "MinIO / Cloudflare R2"]
relatedNotes:
  - "003-posky-multi-tenancy-strategy"
  - "014-tikar-storage-abstraction-redis-streams"
featured: false
draft: false
---

## Context & Constraints

Tim kecil yang bekerja *Work From Anywhere (WFA)* sering menghadapi masalah tugas tersebar, laporan mingguan via chat yang sulit dilacak, serta presensi yang tidak tervalidasi. **Sinkro** disusun sebagai dokumen PRD, SRS, skema database, spesifikasi API, dan *user flow* untuk menjawab masalah tersebut dengan biaya ringan dibanding tools generik.

## Key Architecture Decisions

1. **Satu Dashboard Terintegrasi:** Menggabungkan *task tracking* (Kanban/List), presensi WFA (timestamp, GPS, selfie), dan draf laporan mingguan otomatis dari daftar task selesai beserta *e-approval* manager.
2. **RBAC Multi-Workspace:** Mendukung role `Owner`, `Manager`, dan `Staff` dengan *Tenant Switcher* agar satu akun dapat bergabung di beberapa workspace tanpa logout.
3. **Storage Terpisah:** Foto presensi disimpan di Object Storage (MinIO lokal / R2 produksi), sedangkan backend Go menjaga footprint tetap ringan.

## Outcomes & Known Gaps

- Dokumentasi spesifikasi lengkap (`prd.md`, `srs.md`, `api-specification.md`, `database-schema.md`, `design-ui.md`, `user-flow-diagram.md`, `product-backlog.md`).
- Masih berstatus blueprint/spesifikasi MVP; modul billing, AI summarizer, dan aplikasi mobile native sengaja ditunda ke pasca-MVP.
