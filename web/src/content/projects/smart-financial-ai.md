---
title: "Smart Financial Planner (Bankruptcy Prediction & OCR)"
role: "Full-Stack Developer"
period: "2026"
status: "Prototype"
summary: "Aplikasi manajemen keuangan cerdas dengan pemindai struk berbasis Tesseract OCR serta fitur prediksi risiko kebangkrutan menggunakan FastAPI, PostgreSQL, dan Next.js."
constraints:
  - "Integrasi pemrosesan gambar/OCR terisolasi di backend Python FastAPI"
  - "Skema transaksi dan laporan keuangan konsisten di PostgreSQL dengan validasi Pydantic"
stack: ["Next.js 14", "Tailwind CSS", "Zustand", "FastAPI", "SQLAlchemy", "PostgreSQL", "Tesseract OCR"]
relatedNotes: ["sanitasi-output-llm-dan-ocr-backend"]
repoUrl: "https://github.com/RizalRio/mq-smart-finacial-py"
featured: false
draft: false
---

## Context & Constraints

**Smart Financial Planner** mengeksplorasi penggabungan aplikasi pencatatan keuangan modern dengan ekstraksi data dokumen (OCR) dan analitik risiko kebangkrutan pada arsitektur *monorepo* sederhana (`backend/` FastAPI dan `frontend/` Next.js).

## Key Architecture Decisions

1. **FastAPI + SQLAlchemy + Pydantic:** Memberikan dokumentasi OpenAPI/Swagger otomatis (`/docs`) serta validasi ketat untuk payload transaksi dan metrik keuangan.
2. **Tesseract OCR di Backend:** Ekstraksi teks struk dilakukan di layer layanan Python agar klien web tetap ringan.
3. **Alur Branch Terstruktur:** Memisahkan branch `main` (stabil), `dev` (integrasi mingguan), dan `feature/*`.

## Outcomes & Known Gaps

- Fondasi full-stack (Docker opsional, Swagger, frontend Zustand) tersedia di repositori publik.
- Akurasi OCR sangat bergantung pada kualitas pencahayaan gambar struk sehingga masih membutuhkan koreksi manual pengguna sebelum transaksi disimpan.
