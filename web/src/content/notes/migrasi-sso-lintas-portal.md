---
title: "Menyiapkan Aplikasi Standalone untuk Migrasi SSO"
type: "note"
date: 2026-12-07
summary: "Pola Identity Adapter, kolom sso_user_id nullable, dan JIT account linking agar aplikasi auth lokal siap berpindah ke SSO gateway tanpa rombak logic."
tags: ["sso", "auth", "architecture", "backend"]
project: "Titian Nusantara"
featured: false
draft: false
---

*Catatan ini merupakan abstraksi ter-sanitasi dari SOP kesiapan integrasi SSO lintas platform internal.*

## Masalah

Saat beberapa produk masih berjalan dengan autentikasi lokal masing-masing, migrasi menuju SSO terpusat di fase berikutnya sering kali memaksa perombakan besar pada controller, service, dan relasi pengguna.

## Pola yang Diterapkan: Identity Adapter

Prinsip utamanya: **controller dan business logic tidak pernah membaca atau mem-parse JWT secara langsung.** Seluruh resolusi identitas melewati satu middleware khusus.

1. **Kesiapan Skema Pengguna:**
   - Primary key tetap UUID lokal agar relasi domain internal tidak terikat pada sistem eksternal.
   - Menyediakan kolom penghubung `sso_user_id` (`UNIQUE`, `NULLABLE`) sejak awal.
   - Email bersifat `UNIQUE` dan dinormalisasi (*lowercase*) sebagai kunci pencocokan akun.
   - Kolom `password_hash` dibuat `NULLABLE` untuk mengakomodasi akun yang kelak login murni melalui SSO/OAuth.
   - Hak akses/role dan status aktif tetap dikelola di database lokal aplikasi, bukan diserahkan sepenuhnya ke penyedia SSO.
2. **Transisi Middleware Dua Fase:**
   - *Fase 1 (Standalone):* Middleware memvalidasi JWT lokal, memeriksa tipe token, lalu membaca role & status aktif terbaru dari database lokal.
   - *Fase 2 (SSO Gateway / ForwardAuth):* Cukup mengganti isi middleware untuk membaca header identitas terverifikasi dari gateway dan menjalankan *Just-In-Time (JIT) Account Linking*, tanpa mengubah controller.
3. **Logika JIT Account Linking:**
   Cari berdasarkan `sso_user_id` → jika belum ada, cocokkan lewat `email` dan isi `sso_user_id` pada baris lama → jika tetap belum ada, buat baris pengguna lokal baru dengan role default.
4. **Kesiapan Frontend:**
   Isolasi modul login/register dalam komponen terpisah dan bungkus pengelolaan token pada satu service API agar perpindahan ke redirect SSO tidak menyebar ke ratusan komponen UI.

## Trade-off

Menyiapkan kolom dan lapisan adapter di muka menambah sedikit boilerplate pada fase MVP, tetapi memangkas drastis risiko downtime dan regresi ketika integrasi SSO diaktifkan.
