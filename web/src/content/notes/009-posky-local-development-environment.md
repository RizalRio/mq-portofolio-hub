---
title: "Local Development Environment: Native Stack"
type: "adr"
date: 2026-08-23
summary: "Menjalankan service lokal secara native dengan version manager (nvm, pyenv, PHP 8.3) untuk iterasi cepat di perangkat berspesifikasi terbatas."
tags: ["dx", "devtools", "development", "workflow"]
project: "WebifyLab Posky"
adrId: "ADR-009"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

Development membutuhkan beberapa service sekaligus: PHP, Node.js (Next.js), PostgreSQL, Redis, dan Python. Menjalankan Docker Desktop di mesin lokal memakan alokasi RAM dan CPU yang besar.

## Decision

Untuk fase development lokal, dipilih **Native Stack dengan Version Manager** (PHP 8.3, `nvm` untuk Node 20 LTS, `pyenv` untuk Python 3.10+, serta PostgreSQL & Redis native), sedangkan Docker Compose diprioritaskan pada lingkungan server/production.

## Consequences

- **Positif:** Performa lokal cepat tanpa overhead virtualisasi VM Docker, ramah perangkat 8 GB RAM, debugging IDE lebih langsung, dan iterasi perubahan file lebih instan.
- **Negatif:** Potensi *environment drift* antar perangkat dan waktu setup awal lebih lama (`30-60` menit).
- **Mitigasi:** Kunci versi dengan `.nvmrc`, `.python-version`, dan `.php-version`, sediakan `docs/SETUP.md` serta skrip bootstrap, dan gunakan staging VPS untuk verifikasi paritas production.
