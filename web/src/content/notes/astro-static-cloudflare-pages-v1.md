---
title: "Memilih Astro Statis dan Cloudflare Pages untuk Personal Hub V1"
type: "note"
date: 2026-12-27
summary: "Alasan memilih kompilasi statis penuh dan Git sebagai sumber konten agar biaya operasional nol dan beban perawatan minimal."
tags: ["astro", "cloudflare-pages", "architecture"]
featured: true
draft: false
---

## Masalah

Saat merancang `satriapiningit.my.id`, godaan awalnya adalah memakai framework full-stack lengkap dengan database, CMS admin, dan form kontak aktif sejak hari pertama. Masalahnya, untuk personal hub dan notebook teknis yang diperbarui secara berkala lewat Markdown, server runtime justru menambah pekerjaan pemeliharaan tanpa memberi nilai nyata bagi pembaca.

## Pendekatan V1

1. **Kompilasi statis penuh (`output: 'static'`):**
   Seluruh halaman dibangun di waktu build oleh Astro 7 dan dikirim sebagai HTML, CSS, serta sedikit vanilla JS ke Cloudflare Pages.
2. **Git sebagai CMS + validasi fail-fast:**
   Artikel, ADR, dan studi kasus disimpan langsung sebagai file Markdown di repositori. Skema Zod di `web/src/content.config.ts` menggagalkan build bila ada metadata yang kurang, termasuk kewajiban `adrId` dan `adrStatus` pada setiap catatan bertipe `adr`.
3. **Kontak langsung tanpa form dummy:**
   Di V1, halaman `/contact` mengandalkan tautan `mailto:`, tombol Copy Email, GitHub, dan LinkedIn. Form dinamis dengan Cloudflare Pages Functions, D1, dan Turnstile ditunda ke V2.

## Batasan yang Diterima

- Publikasi tulisan baru membutuhkan `git commit` dan `git push`, bukan editor visual di browser.
- Belum ada penghitung kunjungan (*view counter*) atau kotak masuk pesan tersimpan langsung di situs.
- Untuk skala pembacaan portofolio dan catatan engineering saat ini, trade-off tersebut jauh lebih ringan daripada merawat VPS dan database aktif.
