---
title: "Redesign UI Navy-first Institutional & Error Resilience"
type: "adr"
date: 2026-12-26
summary: "Menyelaraskan sistem warna ke identitas logo (Navy, Teal, Amber) dalam Light Mode serta menyeragamkan state loading, 404, dan error di halaman dinamis."
tags: ["design-system", "ui-ux", "accessibility", "nextjs"]
project: "Titian Nusantara"
adrId: "ADR-016"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

*Catatan ini merupakan abstraksi ter-sanitasi dari pembaruan desain antarmuka portal company profile.*

Tampilan awal memiliki beberapa masalah utama: palet warna sebelumnya tidak selaras dengan identitas logo resmi (Deep Navy, Cyan-Teal, Warm Amber), komposisi antar seksi terasa monoton serta penuh dekorasi generik (blur orb, badge ikon berulang, warna latar hardcoded), navigasi memuat tautan ke halaman layanan yang belum tersedia, dan respons HTTP `404` pada rute dinamis memicu error overlay pada mode development akibat pemanggilan `console.error`.

## Decision

1. **Sistem Warna Navy-first Institutional (Light Mode):** Menetapkan token terpusat berbasis warna logo dengan latar alabaster terang, teks navy gelap berkontras tinggi (`WCAG AA`), warna primer Deep Navy, aksen teks/ring Cyan-Teal yang lolos kontras di atas putih, dan sorotan hemat Warm Amber dengan teks gelap. Mode gelap sementara dihapus untuk menjaga konsistensi kualitas satu tema.
2. **Tipografi & Aksesibilitas:** Menggunakan `Plus Jakarta Sans` sebagai font utama, menyertakan skip link, navigasi keyboard pada dropdown dan modal (`Escape`), `cursor: pointer` terpusat, tap target mobile minimal `44px`, serta dukungan `prefers-reduced-motion`.
3. **Resiliensi State Halaman Dinamis:** Menghapus tautan navigasi yang belum memiliki data aktif dan memperkenalkan komponen bersama (`PageState`) untuk menangani `loading`, `not-found` (tanpa `console.error` untuk HTTP `404`), `error` dengan tombol coba lagi, dan `empty`.

## Consequences

- **Positif:** Identitas visual kohesif dengan logo di seluruh halaman publik maupun panel admin melalui CSS variables, tampilan lebih berwibawa dan bebas dekorasi berlebih, serta penanganan `404` yang bersih.
- **Trade-off:** Dukungan dark mode harus dirancang ulang secara terpisah jika kelak dibutuhkan kembali.
