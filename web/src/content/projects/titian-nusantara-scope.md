---
title: "Titian Nusantara: Product & Tech Lead Scope"
role: "Product & Technology Lead"
period: "2022 - Present"
status: "Active Lead Scope"
summary: "Abstraksi peran dari Project Lead Developer (2022) hingga Product & Technology Lead di Titian Nusantara: menjaga keandalan sistem, arsitektur, dan delivery produk TIKES serta TIKAR."
constraints:
  - "Sanitasi penuh: tanpa data peserta, skema database internal, kredensial, atau kode perusahaan"
  - "Fokus pada proses pengambilan keputusan, batas domain, tata kelola aset digital, dan keandalan operasional"
stack: ["System Architecture", "Go & PHP/CI4", "Next.js & Flutter", "PostgreSQL", "Product & Tech Leadership"]
relatedNotes:
  - "pragmatic-ai-engineering"
  - "013-tikar-httponly-cookie-edge-proxy-auth"
  - "014-tikar-storage-abstraction-redis-streams"
  - "015-titian-monorepo-migration"
  - "016-titian-ui-redesign-navy-institutional"
  - "onet-data-pipeline-career-mapping"
  - "migrasi-sso-lintas-portal"
featured: true
draft: false
---

## Context & Constraints

Studi kasus ini mendokumentasikan abstraksi aman dari perjalanan peran saya di Titian Nusantara: dimulai sebagai **Project Lead Developer** (`Apr 2022 - Agu 2026`) untuk pengiriman 3 produk utama, lalu berlanjut sebagai **Product & Technology Lead** (`Sep 2026 - Sekarang`) yang mengawal strategi, tata kelola, dan pengembangan end-to-end **TIKES** (platform wellbeing & kesehatan mental) serta **TIKAR** (platform asesmen & karier).

Sesuai prinsip kerahasiaan, halaman ini tidak mempublikasikan skema database internal, screenshot dashboard tertutup, URL layanan privat, data peserta, maupun kode sumber perusahaan.

## Key Architecture Decisions

1. **Spesifikasi tertulis sebelum implementasi:**
   Sebelum menulis kode atau mendelegasikan tugas lintas tim (psikologi, bisnis, operasional, dan teknologi), tujuan, alur pengguna, batasan, dan kriteria selesai diselaraskan lebih dulu dalam dokumen spesifikasi yang ringkas.
2. **Pemilihan stack pragmatis sesuai karakter produk:**
   Pengembangan mengandalkan fondasi yang jelas per fungsi: CodeIgniter 4 dan PostgreSQL untuk sistem asesmen terstruktur, REST API Golang dengan Next.js untuk portal dan CMS headless, serta Golang API dan Flutter/Dart untuk aplikasi lintas platform.
3. **Tata kelola aset digital, QA, dan integrasi terkendali:**
   Keamanan autentikasi, integrasi API eksternal (seperti SIAKAD), dokumentasi teknis, dan alur review/QA dijaga agar produk tetap siap untuk uji coba internal maupun pilot eksternal. Refleksi alur kerja harian dengan bantuan AI dibahas terpisah pada [Alur Kerja Product & Tech Lead di Era AI](/notes/pragmatic-ai-engineering).

## Outcomes & Known Gaps

**Fokus dampak:**
- Pengiriman end-to-end produk utama dari tahap perancangan konsep hingga deployment dan pemeliharaan rutin.
- Dokumentasi keputusan teknis, tata kelola aset digital (source code, database, server, domain), dan koordinasi lintas divisi yang lebih rapi.

**Batasan catatan ini:**
- Karena sifat informasi internal yang disanitasi, halaman ini sengaja tidak mencantumkan metrik bisnis atau angka performa sistem internal perusahaan.
