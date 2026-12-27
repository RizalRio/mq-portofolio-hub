---
title: "Standar REST API dengan Format JSON Seragam"
type: "adr"
date: 2026-08-23
summary: "Memilih REST API berversi (/api/v1/) dengan envelope JSON seragam agar universal dikonsumsi oleh klien Next.js dan worker Python."
tags: ["api", "rest", "architecture", "standards"]
project: "WebifyLab Posky"
adrId: "ADR-012"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

API harus dikonsumsi lintas bahasa oleh dua klien berbeda: Next.js (TypeScript) dan Python worker. Opsi desain yang dibandingkan adalah REST, GraphQL, dan tRPC.

## Decision

Memilih **REST API** berversi (`/api/v1/`) dengan struktur respons JSON seragam:
- **Success:** `{ "success": true, "data": ..., "meta": { "page", "per_page", "total" } }`
- **Error:** `{ "success": false, "error": { "code", "message", "errors" } }`

## Consequences

- **Positif:** Universal untuk berbagai bahasa (JS, Python, Go), memanfaatkan HTTP status codes dan caching standar, mudah didokumentasikan otomatis dengan OpenAPI/Swagger, dan ramah bagi developer baru.
- **Negatif:** Potensi *over-fetching*/*under-fetching* serta kebutuhan disiplin *versioning* saat ada perubahan breaking.
- **Mitigasi:** Parameter `?include=` untuk *eager loading* relasi, transformasi seragam lewat API Resources, dan versioning sejak hari pertama.
