---
title: "WebifyLab Posky: Multi-Mode SaaS POS & AI Analytics"
role: "System Architect & Full-Stack Developer"
period: "2026"
status: "Prototype"
summary: "SaaS Point of Sale multi-tenant untuk bisnis hybrid (barang, jasa, persewaan) dengan worker Python terpisah untuk Prophet sales forecasting, AHP supplier scoring, dan segmentasi pelanggan RFM."
constraints:
  - "Mendukung 3 mode transaksi (retail, jasa, rental) dalam satu skema database multi-tenant hemat biaya"
  - "Komputasi forecasting & AHP tidak boleh memblokir kecepatan transaksi kasir (<200ms)"
  - "Target lingkungan dev ringan tanpa mewajibkan Docker Desktop"
stack: ["Next.js 16", "Laravel 11", "PostgreSQL 15+", "Redis Queue", "Python (Prophet & AHP)"]
relatedNotes:
  - "003-posky-multi-tenancy-strategy"
  - "004-posky-ai-worker-separation"
  - "005-posky-polymorphic-transactions-design"
  - "006-posky-redis-queue-for-laravel-python"
  - "007-posky-postgresql-as-primary-database"
  - "008-posky-authentication-strategy"
  - "009-posky-local-development-environment"
  - "010-posky-multi-tenant-routing"
  - "011-posky-frontend-state-management"
  - "012-posky-rest-api-standard"
repoUrl: "https://github.com/RizalRio/mq-webifylab-posky"
featured: true
draft: false
---

## Context & Constraints

**POSKY** dirancang untuk UMKM yang menjalankan model bisnis campuran: penjualan barang fisik, layanan jasa berbasis jadwal, dan persewaan aset dengan deposit. Menggabungkan ketiga alur tersebut bersama fitur analitik lanjutan (forecasting & evaluasi supplier) menuntut batas arsitektur yang jelas sejak awal.

## Key Architecture Decisions

Seluruh 10 keputusan arsitektur utama didokumentasikan terpisah sebagai ADR (`ADR-003` s.d. `ADR-012`):

- **Data & Multi-Tenancy:** Shared Schema (`tenant_id` UUID) dengan Global Scopes di atas PostgreSQL 15+, relasi polimorfik untuk `transaction_items`, dan routing subdomain.
- **Pemisahan AI Worker:** Laravel menangani transaksi inti lalu mengirim job ke Redis Queue agar Python worker menjalankan Prophet forecasting dan AHP scoring secara asinkron.
- **API, Auth, & Frontend:** REST API `/api/v1/` berformat envelope seragam, Laravel Sanctum (cookie SPA + scoped PAT), serta pemisahan Zustand dan TanStack Query di Next.js.

## Outcomes & Known Gaps

- Menghasilkan cetak biru arsitektur dan 10 ADR lengkap yang menjadi panduan pengembangan `frontend/`, `backend/`, dan `ai-worker/`.
- Tantangan lanjutan jika tenant tumbuh besar adalah penambahan *Row Level Security (RLS)* atau *partitioning*, serta *high availability* pada Redis Queue.
