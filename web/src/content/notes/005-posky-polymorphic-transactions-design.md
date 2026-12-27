---
title: "Polymorphic Relation untuk Transaction Items"
type: "adr"
date: 2026-08-23
summary: "Menggunakan relasi polimorfik pada transaction_items untuk menyatukan transaksi barang, jasa, dan persewaan dalam satu sistem."
tags: ["database", "postgresql", "laravel", "modeling"]
project: "WebifyLab Posky"
adrId: "ADR-005"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

WebifyLab Posky mendukung 3 mode bisnis dalam satu platform:
- **Barang:** penjualan produk fisik (stok, SKU, harga).
- **Jasa:** booking layanan (durasi, teknisi, jadwal).
- **Persewaan:** item rental (deposit, periode sewa, denda).

Opsi yang dipertimbangkan adalah membuat 3 tabel terpisah atau satu tabel `transaction_items` dengan relasi polimorfik (`itemable_type` dan `itemable_id`).

## Decision

Memilih **Polymorphic Relation** pada tabel `transaction_items` (`id`, `transaction_id`, `itemable_type`, `itemable_id`, `quantity`, `unit_price`, `subtotal`), didampingi tabel spesifik opsional (`rental_bookings`, `service_schedules`) untuk atribut khusus.

## Consequences

- **Positif:** Mudah menambah mode bisnis baru (misal langganan) tanpa merombak tabel transaksi, pelaporan penjualan cukup dari satu tabel, dan didukung native oleh Eloquent (`morphTo`, `morphMany`).
- **Negatif:** Database tidak dapat menerapkan *foreign key constraint* langsung pada `itemable_id`, dan JOIN ke tabel spesifik membutuhkan filter `itemable_type`.
- **Mitigasi:** Validasi integritas di level aplikasi (model events), composite index `(itemable_type, itemable_id)`, serta penggunaan `morphMap` agar nama class tidak ter-hardcode di database.
