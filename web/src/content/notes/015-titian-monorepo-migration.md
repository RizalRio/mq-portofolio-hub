---
title: "Migrasi Polyrepo ke Monorepo dengan Git Subtree"
type: "adr"
date: 2026-12-26
summary: "Menyatukan backend Go dan frontend Next.js ke satu monorepo via git subtree agar riwayat commit utuh dan CI/CD terisolasi dengan filter paths."
tags: ["monorepo", "git", "ci-cd", "devops"]
project: "Titian Nusantara"
adrId: "ADR-015"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

*Catatan ini merupakan abstraksi ter-sanitasi dari penyatuan repositori portal company profile & CMS internal.*

Backend (Go + Gin + GORM) dan frontend (Next.js App Router) sebelumnya berada di dua repositori terpisah padahal selalu di-deploy bersama ke satu server dengan satu berkas orkestrasi container. Hal ini membuat perubahan kontrak API membutuhkan dua PR terpisah, penamaan secrets CI/CD tidak seragam, dan workflow frontend sempat ikut memicu rebuild/restart container API.

## Decision

1. **Monorepo sederhana tanpa tooling berat:** Menggabungkan kedua kode sumber ke dalam struktur folder `backend/`, `frontend/`, `docs/`, dan `.github/workflows/` tanpa menambahkan Turborepo atau Nx karena Go dan Next.js tidak berbagi runtime dependency.
2. **Impor riwayat via `git subtree add`:** Mempertahankan seluruh `git log` dan `git blame` dari kedua repositori sumber di dalam satu repositori baru.
3. **CI/CD terpusat dengan filter `paths`:** Memisahkan dua workflow root berdasarkan direktori (`backend/**` dan `frontend/**`), menyeragamkan penamaan secrets deployment, serta menjaga target registry container tetap kompatibel agar konfigurasi orkestrasi di server produksi tidak perlu diubah saat cutover (*zero-change*).
4. **Migrasi di staging clone bersih:** Proses penggabungan dijalankan di direktori clone terpisah agar file lokal yang di-ignore (`.env`, unggahan lokal, `node_modules`) tetap aman selama cutover.

## Consequences

- **Positif:** Satu tempat PR dan dokumentasi arsitektur, deploy antar layanan terisolasi sehingga perubahan frontend tidak mengganggu container backend, serta riwayat commit tetap utuh.
- **Trade-off:** Ukuran histori Git menggabungkan kedua repo lama, dan koordinasi izin package registry diperlukan selama transisi namespace.
