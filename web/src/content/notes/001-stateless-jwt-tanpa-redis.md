---
title: "Stateless JWT Tanpa Redis Session Store"
type: "adr"
date: 2026-10-18
summary: "Menggunakan JWT + bcrypt tanpa Redis untuk menekan penggunaan memori di server spesifikasi kecil."
tags: ["auth", "jwt", "architecture"]
project: "WebifyLab"
adrId: "ADR-001"
adrStatus: "Accepted"
featured: true
draft: false
---

## Context

Pada cetak biru **WebifyLab Portal** (`mq-webifylab-portal`), target infrastruktur awal adalah VPS tunggal dengan spesifikasi `1 vCPU / 1 GB RAM`. Server tersebut sudah direncanakan menjalankan API backend Go (Gin/GORM), database PostgreSQL, dan frontend Next.js.

Panel `/admin` membutuhkan mekanisme autentikasi untuk operasi CMS (CRUD profil, layanan, artikel, studi kasus, dan pembacaan inbox pesan). Menambahkan instance Redis khusus untuk menyimpan session store akan memakan porsi memori ekstra serta menambah satu komponen layanan lagi yang harus dipantau dan dirawat.

## Decision

Menggunakan **stateless JWT (JSON Web Token)** yang diverifikasi langsung di middleware backend Go, dipadukan dengan hashing password **bcrypt**, tanpa menjalankan layanan Redis terpisah.

## Consequences

- **Jejak memori lebih hemat:** Satu proses layanan (`redis-server`) hilang dari topologi server sehingga alokasi RAM difokuskan untuk Go API, PostgreSQL, dan Next.js.
- **Operasional lebih sederhana:** Deploy dan debugging autentikasi hanya melibatkan secret signing key dan konfigurasi environment backend.
- **Trade-off keamanan diterima untuk cakupan V1:** Server tidak dapat mencabut (*revoke*) token JWT secara instan sebelum masa kedaluwarsa (*expiry*) berakhir.

## Trade-offs & Upgrade Path

Keputusan ini masuk akal untuk panel admin dengan jumlah pengguna sangat kecil dan anggaran server minim. Jika sistem nanti berkembang ke banyak pengguna aktif atau membutuhkan fitur *force logout* seketika, jalur peningkatan yang disarankan adalah:

1. Memperpendek umur *access token* dan menambahkan *refresh token* tersimpan di PostgreSQL (tabel khusus) sebelum benar-benar menambah Redis.
2. Baru memperkenalkan Redis apabila beban baca/tulis pengecekan sesi mulai membebani database utama.
