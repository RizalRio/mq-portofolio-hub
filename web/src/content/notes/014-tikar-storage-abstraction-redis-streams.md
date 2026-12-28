---
title: "Abstraksi Storage Lokal, Redis Streams, & Standby Guard"
type: "adr"
date: 2026-11-30
summary: "Mengabstraksikan storage file lewat interface tunggal, mengganti Pub/Sub ke Redis Streams consumer group, dan memisahkan probe liveness/readiness."
tags: ["golang", "storage", "redis", "reliability"]
project: "Titian Nusantara"
adrId: "ADR-014"
adrStatus: "Accepted"
featured: true
draft: false
---

## Context

*Catatan ini merupakan abstraksi ter-sanitasi dari penguatan keandalan backend pada platform asesmen internal.*

Beberapa handler sebelumnya menulis berkas unggahan ke path relatif yang tidak seragam sementara migrasi ke object storage (S3/R2/MinIO) belum dijadwalkan. Di sisi pemrosesan asinkron, penggunaan Redis Pub/Sub broadcast rawan memproses event ganda saat replika bertambah, dan endpoint health check tunggal berpotensi memicu *restart loop* ketika dependency sementara terputus.

## Decision

1. **Interface Abstraksi Storage (`FileStore`):** Semua operasi simpan, baca, dan hapus file melewati satu interface dengan implementasi default disk lokal yang memiliki perlindungan *path traversal*. Saat object storage eksternal siap dipakai, cukup tambahkan implementasi baru tanpa mengubah handler.
2. **Redis Streams + Consumer Group:** Event pemrosesan asesmen berpindah dari Pub/Sub biasa ke `XREADGROUP` + `XACK` lengkap dengan klaim ulang pesan tertunda (`XAUTOCLAIM`) saat startup dan `recover()` pada loop worker.
3. **Pemisahan Probe & Standby 503 Guard:** Memisahkan probe `/livez` (liveness) dan `/readyz` (readiness mengecek database + Redis), serta memasang middleware guard yang mengembalikan HTTP `503 Service Unavailable` secara terkendali apabila database belum terhubung saat boot.

## Consequences

- **Positif:** Tetap hemat biaya menggunakan volume disk lokal saat ini dengan jalur migrasi object storage yang bersih; worker aman dijalankan multi-replica tanpa duplikasi proses; server API terhindar dari panic `500` saat database booting.
- **Trade-off:** Membutuhkan konfigurasi dan pemantauan *pending entries list* (PEL) pada Redis Streams saat terjadi kegagalan worker berulang.
