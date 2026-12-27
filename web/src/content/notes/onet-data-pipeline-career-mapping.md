---
title: "Pipeline Data O*NET & Pencocokan Minat RIASEC"
type: "note"
date: 2026-10-15
summary: "Catatan arsitektur ter-sanitasi untuk ekstraksi taksonomi profesi O*NET, indexing PostgreSQL FTS + JSONB, dan pencocokan asinkron profil RIASEC."
tags: ["data-pipeline", "postgresql", "full-text-search", "architecture"]
project: "Titian Nusantara"
featured: false
draft: false
---

*Catatan ini merupakan abstraksi ter-sanitasi dari rancangan pipeline data karier pada ekosistem asesmen internal.*

## Tujuan

Setelah pengguna menyelesaikan asesmen minat bakat **RIASEC** (Holland Code) dan memperoleh profil 3 huruf dominan (misal `RIE` atau `SEC`), sistem perlu memetakan profil tersebut secara cepat dan konsisten ke taksonomi profesi standar internasional **O*NET** (SOC code, *Job Zone*, dan *core skills*).

## Tahapan Pipeline

1. **Ekstraksi Batch (Offline / Bulk):**
   Mengunduh rilis basis data resmi O*NET (tab-delimited) daripada bergantung pada HTTP API eksternal saat runtime. Berkas inti yang digabungkan berdasarkan kode SOC meliputi data profesi, skor minat RIASEC (*high-point code*), *Job Zones* (level 1–5), dan daftar *skills* berbobot penting.
2. **Normalisasi Data Antara:**
   Menyatukan atribut ke format JSON ternormalisasi per profesi (`soc_code`, `title`, `description`, `riasec_code`, `job_zone`, `core_skills`) agar proses *seeding* dan pembaruan versi taksonomi bersifat idempoten.
3. **Penyimpanan Hybrid di PostgreSQL:**
   - **Data Master Relasional:** Menyimpan katalog profesi dengan kolom `tsvector` yang diperbarui otomatis lewat trigger PostgreSQL serta indeks **GIN** untuk pencarian teks dan kode RIASEC sub-milidetik.
   - **Snapshot Transaksional JSONB:** Menyimpan hasil rekomendasi per sesi asesmen dalam kolom `jsonb` berindeks GIN agar penulisan cepat dan riwayat hasil tidak berubah walau katalog profesi diperbarui.

## Pelajaran Utama

- Pemrosesan batch offline menghilangkan ketergantungan latensi dan rate limit API eksternal pada jam sibuk asesmen.
- Menggabungkan tabel master terindeks FTS dengan *snapshot* JSONB menjaga integritas historis hasil asesmen pengguna dari waktu ke waktu.
