---
title: "Menjaga Keandalan Integrasi LLM dan OCR di Backend Python"
type: "note"
date: 2026-07-24
summary: "Catatan teknis dari eksperimen DevPulse AI dan Smart Financial Planner: sanitasi JSON keluaran LLM, migrasi html-to-image, dan isolasi OCR di backend FastAPI."
tags: ["ai", "python", "backend", "reliability"]
featured: false
draft: false
---

## Konteks

Pada dua prototipe berbasis Python FastAPI (**DevPulse AI** dan **Smart Financial Planner**), tantangan utamanya bukan memanggil API model atau pustaka OCR, melainkan menjaga hasil dari komponen non-deterministik agar tidak merusak alur aplikasi utama.

## Pola yang Diterapkan

1. **Dua lapis sanitasi output LLM (DevPulse AI):**
   Model bahasa kerap membungkus JSON di dalam blok markdown atau menyisipkan karakter tambahan. Prompt diarahkan untuk mengembalikan JSON murni, lalu backend FastAPI melakukan pembersihan string sebelum memanggil `json.loads()` dan validasi skema.
2. **Ekspor kartu yang kompatibel dengan warna CSS modern:**
   Pada fitur unduh kartu persona PNG, `html2canvas` diganti dengan `html-to-image` agar format warna Tailwind terbaru (`oklch`/`lab`) tetap ter-render akurat.
3. **Isolasi Tesseract OCR dan koreksi manusia (Smart Financial Planner):**
   Ekstraksi teks struk dijalankan di layanan backend Python dengan validasi Pydantic agar klien web tetap ringan. Karena akurasi OCR sangat dipengaruhi kualitas pencahayaan gambar, pengguna tetap meninjau dan mengoreksi hasil sebelum transaksi disimpan ke PostgreSQL.

## Batasan yang Diterima

- Kedua proyek berstatus prototipe sehingga belum memakai antrean job asinkron atau caching Redis untuk beban besar.
- Validasi backend memperkecil risiko data rusak, tetapi tidak menggantikan pemeriksaan manual pada hasil OCR yang buram.
