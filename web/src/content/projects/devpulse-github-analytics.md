---
title: "DevPulse AI: GitHub Developer Persona Analyzer"
role: "Full-Stack, Data Analyst & AI Engineer"
period: "2026"
status: "Prototype"
summary: "Eksperimen full-stack yang mengekstrak statistik repositori GitHub API, membangun prompt terstruktur untuk LLM (Gemini), dan mengekspor kartu persona developer beresolusi tinggi."
constraints:
  - "Output LLM sering tidak konsisten sehingga wajib melewati validasi/pembersihan JSON di backend"
  - "Export kartu PNG harus mendukung warna CSS modern (oklch/lab) dari Tailwind"
  - "Menghormati batas rate limit GitHub API baik dengan maupun tanpa token"
stack: ["FastAPI", "Python", "Google Gemini API", "Next.js", "Tailwind CSS", "html-to-image"]
relatedNotes: ["sanitasi-output-llm-dan-ocr-backend"]
repoUrl: "https://github.com/RizalRio/sq-devpulse"
featured: false
draft: false
---

## Context & Constraints

**DevPulse AI** dibangun sebagai proyek mini-hackathon akhir pekan untuk mengintegrasikan ekstraksi data (`GitHub Public API`), analisis agregasi statistik bahasa/bintang, *prompt engineering* LLM, dan antarmuka Next.js yang responsif.

## Key Architecture Decisions

1. **Dua Lapis Sanitasi JSON LLM:** Prompt memaksa keluaran JSON murni, ditambah *string cleansing* di backend FastAPI untuk menangani blok markdown atau koma berlebih sebelum `json.loads()`.
2. **Migrasi ke `html-to-image`:** Mengganti `html2canvas` yang gagal merender ruang warna `oklch`/`lab` Tailwind terbaru agar kartu persona dapat diunduh bersih sebagai PNG.
3. **Dukungan `GITHUB_TOKEN` Opsional:** Aplikasi tetap berjalan untuk pengguna anonim (`60 req/jam`) sekaligus otomatis memanfaatkan token bila tersedia di environment.

## Outcomes & Known Gaps

- Mendemonstrasikan alur data end-to-end dari ekstraksi API eksternal hingga visualisasi kartu persona yang bisa diunduh.
- Karena dibangun dalam cakupan prototipe cepat, belum dilengkapi caching Redis atau antrean job untuk profil dengan ratusan repositori.
