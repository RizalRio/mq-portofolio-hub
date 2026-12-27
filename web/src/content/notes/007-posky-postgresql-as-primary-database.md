---
title: "PostgreSQL sebagai Primary Database"
type: "adr"
date: 2026-08-23
summary: "Memilih PostgreSQL 15+ dibanding MySQL karena kebutuhan JSONB, window functions, materialized views, dan kepatuhan ACID transaksi."
tags: ["postgresql", "database", "analytics", "architecture"]
project: "WebifyLab Posky"
adrId: "ADR-007"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

WebifyLab Posky menyimpan data multi-tenant, transaksi finansial, dan hasil analitik AI. Dibutuhkan fitur `JSONB` untuk konfigurasi tenant dinamis, *window functions* untuk analisis RFM & Cohort, *materialized views* untuk dashboard, serta integritas ACID yang ketat.

## Decision

Memilih **PostgreSQL 15+** sebagai database relasional utama dibanding MySQL/MariaDB.

## Consequences

- **Positif:** Dukungan penuh `JSONB`, CTE/window functions/materialized views, *strict type checking*, full-text search bawaan untuk MVP, serta opsi *Row Level Security (RLS)* sebagai lapisan pengaman multi-tenancy tambahan.
- **Negatif:** Kurva belajar lebih tinggi dan ketersediaan di shared hosting terbatas (namun penuh di VPS/container).
- **Mitigasi:** Jalankan via Docker/package lokal, gunakan query builder database-agnostic, dan uji paket Laravel yang dipilih terhadap PostgreSQL sejak awal.
