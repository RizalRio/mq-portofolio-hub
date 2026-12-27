---
title: "AI Worker Separation: Python sebagai Background Service"
type: "adr"
date: 2026-08-23
summary: "Memisahkan komputasi Prophet forecasting dan AHP scoring ke Python worker asinkron via Redis Queue agar transaksi POS tetap responsif."
tags: ["python", "architecture", "ai", "queue"]
project: "WebifyLab Posky"
adrId: "ADR-004"
adrStatus: "Accepted"
featured: true
draft: false
---

## Context

WebifyLab Posky membutuhkan 2 fitur analitik/AI:
1. **Prophet** untuk *forecasting* stok (time-series prediction).
2. **AHP (Analytic Hierarchy Process)** untuk *supplier scoring* (multi-criteria decision making).

Ada 3 opsi implementasi: menjalankan semua di PHP (`PHP-ML`/`MathPHP`), eksekusi langsung via `shell_exec()`, atau memisahkan Python sebagai *background worker* melalui antrean Redis.

## Decision

Memilih **Python Background Worker** terpisah: Laravel memicu event lalu mendorong job ke Redis Queue, Python worker (RQ/Celery) memproses komputasi dan menyimpan hasil ke PostgreSQL, lalu frontend mengambil hasil melalui polling atau WebSocket.

## Consequences

- **Positif:** Transaksi POS tetap non-blocking (`<200ms`), worker Python dapat diskalakan horizontal secara independen, ekosistem Python (Prophet, scikit-learn, pandas) dapat dipakai langsung, dan job dapat di-retry saat crash.
- **Negatif:** Menambah kompleksitas operasional 2 runtime (PHP + Python), debugging lintas service memerlukan *structured logging*, dan hasil analitik bersifat *eventual consistency*.
- **Mitigasi:** Orkestrasi via Docker Compose, logging JSON terstruktur, serta penanda *"Last updated"* di UI.
