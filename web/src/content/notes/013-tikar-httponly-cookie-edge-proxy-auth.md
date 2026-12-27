---
title: "Autentikasi Cookie HttpOnly & Verifikasi Edge Proxy"
type: "adr"
date: 2026-11-30
summary: "Memindahkan token dari localStorage ke cookie HttpOnly dengan verifikasi kriptografis di edge proxy serta silent refresh dan guard fail-closed."
tags: ["auth", "security", "nextjs", "jwt"]
project: "Titian Nusantara"
adrId: "ADR-013"
adrStatus: "Accepted"
featured: true
draft: false
---

## Context

*Catatan ini merupakan abstraksi ter-sanitasi dari keputusan arsitektur pada salah satu platform asesmen & karier internal.*

Pada implementasi awal, penyimpanan token sesi di `localStorage` dan cookie non-`HttpOnly` memperbesar permukaan risiko XSS. Selain itu, penyematan token pada query string untuk pratinjau berkas kurang aman, dan pemeriksaan payload JWT di layer proxy frontend hanya melakukan decode Base64 tanpa memverifikasi tanda tangan kriptografis.

## Decision

1. **Cookie `HttpOnly`, `SameSite=Lax` di origin yang sama:** Backend menerbitkan access cookie dan refresh cookie (`Secure` aktif pada HTTPS/production). Trafik API dan aset diproxy melalui origin yang sama tanpa menyisipkan token pada URL query string.
2. **Verifikasi Kriptografis di Edge Proxy:** Layer middleware/proxy Next.js memverifikasi tanda tangan JWT menggunakan WebCrypto (mendukung algoritma HMAC dan EdDSA) serta memvalidasi wajib klaim `exp`.
3. **Silent Refresh & Fail-Closed Guard:** Saat access token kedaluwarsa namun refresh cookie masih valid, proxy memanggil endpoint refresh dan meneruskan pembaruan `Set-Cookie`. Guard fitur di sisi klien bersifat *fail-closed* selama sesi belum terhidrasi atau role belum tersedia.
4. **Logout Tahan Token Kedaluwarsa & Isolasi Scope Admin:** Endpoint logout dapat mencabut sesi berbasis refresh token dan membersihkan cookie lama; seluruh rute B2B mewajibkan pemeriksaan scope admin sebelum middleware isolasi tenant.

## Consequences

- **Positif:** Menutup risiko pencurian token via XSS dan *cookie spoofing* pada edge proxy, serta mempertegas batas otorisasi antar divisi admin.
- **Trade-off:** Ketidaksesuaian secret penandatanganan antara backend dan runtime frontend akan membuat semua rute terproteksi tertutup otomatis (*fail-closed*), sehingga sinkronisasi environment variable menjadi prasyarat deploy wajib.
