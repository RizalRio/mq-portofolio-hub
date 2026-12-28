---
title: "SPK Kesiapan Psikologis CPMI (Hybrid AHP + TOPSIS)"
role: "Lead Developer & Decision System Engineer"
period: "2026"
status: "Archived Blueprint"
summary: "Sistem Pendukung Keputusan berbasis web untuk mengukur kesiapan psikologis Calon Pekerja Migran Indonesia menggunakan pembobotan multi-pakar AHP (CR <= 0.1) dan perankingan TOPSIS."
constraints:
  - "Penilaian pakar wajib lolos uji konsistensi matematis (CR <= 0.1) sebelum diagregasi"
  - "Mendukung impor batch kandidat Excel/CSV dan rekomendasi intervensi per kriteria lemah"
  - "Pemisahan hak akses jelas antara Pakar (Psikolog/HRD) dan Admin (P3MI)"
stack: ["Python 3.11+", "Django 6", "PostgreSQL", "NumPy & Pandas", "Tailwind CSS v4"]
relatedNotes: ["hybrid-ahp-topsis-spk-cpmi"]
repoUrl: "https://github.com/RizalRio/tg-spk-kesiapan-psikologis-cpmi"
featured: false
draft: false
---

## Context & Constraints

Evaluasi kesiapan psikologis Calon Pekerja Migran Indonesia (CPMI) melibatkan 8 kriteria psikologis (`C1`–`C8`) dengan tingkat prioritas yang berbeda. Proyek skripsi/riset ini membangun aplikasi web untuk menggantikan penilaian manual dengan komputasi hybrid yang dapat diaudit.

## Key Architecture Decisions

1. **Multi-Expert AHP dengan Gate Konsistensi:** Input perbandingan berpasangan (28 pasang skala Saaty 1–9) diuji nilai *Consistency Ratio* (`CR`). Hanya pakar dengan `CR <= 0.1` yang masuk agregasi bobot akhir.
2. **Perankingan TOPSIS & Pemetaan Intervensi:** Menghasilkan nilai preferensi `CC` (`Siap`, `Cukup Siap`, `Perlu Pelatihan Khusus`) sekaligus mendeteksi kriteria bernilai `< 3.5` untuk menyarankan intervensi spesifik.
3. **Analisis Sensitivitas Spearman:** Mengukur kestabilan ranking saat bobot kriteria diubah proporsional.

Detail formulasi matematis dibahas pada catatan [Hybrid AHP + TOPSIS untuk SPK Kesiapan Psikologis CPMI](/notes/hybrid-ahp-topsis-spk-cpmi).

## Outcomes & Known Gaps

- End-to-end RBAC, seeder data uji coba, impor batch Excel/CSV, serta ekspor laporan CSV berjalan lengkap.
- Data uji pada repositori publik bersifat *synthetic seed* untuk menjaga privasi responden nyata.
