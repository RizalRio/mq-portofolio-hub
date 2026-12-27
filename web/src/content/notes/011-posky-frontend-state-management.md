---
title: "Frontend State Management: Zustand & TanStack Query"
type: "adr"
date: 2026-08-23
summary: "Memisahkan client state (Zustand) dan server state caching (TanStack Query) agar bundle ringan dan boilerplate jauh lebih ringkas dibanding Redux."
tags: ["frontend", "nextjs", "zustand", "react-query"]
project: "WebifyLab Posky"
adrId: "ADR-011"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

Frontend Next.js membutuhkan pengelolaan state untuk sesi pengguna/tenant, state UI lokal (keranjang kasir, sidebar, modal), serta caching data dari REST API backend (produk, transaksi, analitik AI). Opsi yang ditimbang: Redux Toolkit, Zustand + TanStack Query, atau React Context API.

## Decision

Mengadopsi **Zustand** khusus untuk *client/UI state* (session info lokal, cart kasir, toggle UI) dan **TanStack Query** khusus untuk *server state* (caching, deduplikasi request, mutasi, dan background refetching).

## Consequences

- **Positif:** Pemisahan tanggung jawab tegas, boilerplate minimal, performa re-render terkontrol melalui selector pattern, ukuran bundle kecil, dan kompatibel penuh dengan Next.js App Router.
- **Negatif:** Tim harus konsisten menjaga batasan antara state klien dan state server karena memakai dua library berbeda.
- **Mitigasi:** Tetapkan aturan tunggal: data yang berasal dari API masuk ke TanStack Query; state lokal sementara masuk ke Zustand.
