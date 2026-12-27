---
title: "WebifyLab: Reference Blueprint"
role: "Solo Architect & Developer"
period: "2026"
status: "Archived Blueprint"
summary: "Cetak biru arsitektur monorepo Go, PostgreSQL, dan Next.js standalone yang dirancang hemat memori untuk server 1 vCPU / 1 GB RAM (VPS sudah tidak aktif)."
constraints:
  - "Dirancang untuk server 1 vCPU / 1 GB RAM"
  - "Status arsip: VPS sudah tidak aktif"
  - "Tanpa layanan Redis terpisah agar jejak memori tetap rendah"
stack: ["Go 1.25 (Gin/GORM)", "PostgreSQL", "Next.js 16 App Router", "JWT + Bcrypt"]
relatedNotes: ["001-stateless-jwt-tanpa-redis"]
repoUrl: "https://github.com/RizalRio/mq-webifylab-portal"
featured: true
draft: false
---

## Context & Constraints

WebifyLab Portal (`mq-webifylab-portal`) adalah aplikasi web monorepo yang menggabungkan portal profil perusahaan, katalog layanan, portofolio, produk SaaS, artikel teknis, studi kasus, dan CMS admin (`/admin`) dalam satu repositori.

Arsitektur ini dirancang dengan batasan sumber daya ketat: target deployment awal berada pada VPS kelas kecil (`1 vCPU / 1 GB RAM`). Karena itu, setiap komponen infrastruktur tambahan (seperti Redis atau message broker terpisah) dihindari sejak awal agar sisa memori tetap cukup untuk runtime Go, PostgreSQL, dan Next.js.

**Status operasional jujur:** proyek ini berstatus *Archived Blueprint*. VPS tidak lagi aktif dan repositori dipertahankan sebagai referensi desain arsitektur.

## Key Architecture Decisions

1. **Pemisahan lapisan Clean Architecture di backend Go:**
   Kode backend di `backend/internal/` dipecah menjadi `dto`, `handler`, `service`, `repository`, dan `model`. Pemisahan ini membuat aturan validasi, logika bisnis, dan akses GORM tetap terisolasi tanpa menambah kompleksitas microservice.
2. **Endpoint teragregasi `GET /api/v1/company/bundle`:**
   Halaman landing publik membutuhkan profil perusahaan, core values, layanan, paket harga, CTA, dan testimoni sekaligus. Alih-alih menembak banyak endpoint terpisah dari frontend, seluruh data awal dibundel dalam satu permintaan untuk menekan round-trip jaringan.
3. **Stateless JWT + bcrypt tanpa Redis session store:**
   Autentikasi panel `/admin` memvalidasi token JWT langsung di middleware Go dengan password hashing bcrypt. Keputusan ini menekan konsumsi RAM pada target VPS kecil, dengan detail trade-off dicatat di [ADR-001](/notes/001-stateless-jwt-tanpa-redis).

## Outcomes & Known Gaps

**Hasil desain:**
- Struktur monorepo rapi antara `backend/` (Go 1.25, Gin, GORM), `frontend/` (Next.js 16, React 19, TypeScript, Tailwind CSS v4), dan `docs/`.
- Kontrak REST API publik dan admin (`/api/v1/*`) terdefinisi jelas untuk seluruh modul CMS.

**Known gaps yang sengaja belum ditangani:**
- Belum ada mekanisme *token revocation* atau *refresh token rotation* karena tidak menggunakan session store eksternal.
- Tidak ada angka benchmark beban produksi atau profil penggunaan RAM aktual yang tercatat karena VPS sudah dinonaktifkan.
- Penyimpanan media upload masih menggunakan direktori lokal (`backend/public/`), belum dipindahkan ke object storage eksternal.
