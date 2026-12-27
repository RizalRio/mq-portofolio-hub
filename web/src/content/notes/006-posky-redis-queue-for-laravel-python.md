---
title: "Redis Queue untuk Komunikasi Laravel dan Python"
type: "adr"
date: 2026-08-23
summary: "Memanfaatkan Redis Queue sebagai jembatan asinkron Laravel ke Python worker untuk retry otomatis, load balancing, dan reuse infrastruktur."
tags: ["redis", "queue", "laravel", "python"]
project: "WebifyLab Posky"
adrId: "ADR-006"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

Laravel (PHP) dan Python worker perlu berkomunikasi untuk memicu job *forecasting* dan *AHP scoring*. Pilihan yang tersedia meliputi REST API internal, `shell_exec()`, Message Queue (Redis/RabbitMQ), atau gRPC.

## Decision

Memilih **Redis Queue** karena Python worker bersifat asinkron (bukan request-response real-time) dan Redis sudah dipakai untuk kebutuhan caching. Laravel mendorong payload JSON (`tenant_id`, `product_id`, `action`) ke queue, lalu worker Python (RQ/Celery) mengonsumsinya.

## Consequences

- **Positif:** Non-blocking, dukungan *retry* dengan *exponential backoff*, mudah diskalakan dengan multiple worker, serta memanfaatkan Redis yang sudah ada tanpa menambah broker baru seperti RabbitMQ.
- **Negatif:** Data hasil AI bersifat *eventual consistency*, perlu penanganan serialisasi/dead-letter queue, dan Redis menjadi ketergantungan utama (*single point of failure*).
- **Mitigasi:** Tampilkan hasil analitik terakhir (*stale data strategy*) selama job baru berjalan, pantau antrean dengan Horizon/RQ Dashboard, dan batasi jumlah retry sebelum dipindah ke dead-letter queue.
