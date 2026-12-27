---
title: "Hybrid AHP + TOPSIS untuk SPK Kesiapan Psikologis CPMI"
type: "note"
date: 2026-08-20
summary: "Merangkum formulasi pembobotan multi-pakar AHP dengan uji konsistensi CR <= 0.1, perankingan TOPSIS, dan analisis sensitivitas Spearman."
tags: ["ahp", "topsis", "dss", "python", "django"]
project: "SPK Kesiapan Psikologis CPMI"
featured: true
draft: false
---

## Masalah

Menilai kesiapan psikologis Calon Pekerja Migran Indonesia (CPMI) tidak cukup hanya dengan rata-rata skor sederhana. Setiap kriteria psikologis memiliki tingkat kepentingan berbeda menurut pakar, dan konsistensi penilaian pakar harus bisa diverifikasi secara matematis.

## Pendekatan Hybrid

Sistem memisahkan proses menjadi dua tahap:

1. **AHP (Analytic Hierarchy Process)** untuk menentukan bobot prioritas relatif dari 8 kriteria psikologis (`C1`–`C8`):
   - Pakar mengisi `28` pasangan perbandingan berpasangan (`n(n-1)/2`) pada skala Saaty `1–9`.
   - Matriks dinormalisasi per kolom untuk menghasilkan vektor bobot prioritas (`W`).
   - Konsistensi diuji lewat **Consistency Ratio (`CR = CI / RI`)** dengan `RI = 1.41` untuk `n = 8`. Penilaian valid hanya jika **`CR <= 0.1`**.
   - Bobot akhir dihitung dari rata-rata seluruh pakar yang konsisten (*multi-expert aggregation*).
2. **TOPSIS** untuk meranking kandidat:
   - Normalisasi matriks keputusan Euclidean (`R`) dan pembobotan dengan vektor bobot AHP (`V = R * W`).
   - Seluruh 8 kriteria bertipe *Benefit*, sehingga solusi ideal positif (`A+`) adalah maksimum kolom dan negatif (`A-`) minimum kolom.
   - Menghitung jarak Euclidean ke `A+` dan `A-`, lalu menghitung nilai preferensi `CC = D- / (D+ + D-)` pada rentang `0–1`.

## Ambang Kesiapan & Intervensi Otomatis

- **`CC >= 0.60`:** Siap penempatan.
- **`0.40 <= CC < 0.60`:** Cukup Siap (pembekalan singkat pada kriteria pendukung).
- **`CC < 0.40`:** Perlu Pelatihan Khusus.

Untuk kandidat yang belum masuk kategori *Siap*, sistem memeriksa setiap kriteria dengan skor mentah `< 3.5` dan memetakannya ke rekomendasi program intervensi yang relevan (misal konseling motivasi, pelatihan lintas budaya, regulasi emosi, atau komunikasi asertif).

## Analisis Sensitivitas

Stabilitas hasil perankingan diuji dengan mengubah bobot satu kriteria target secara proporsional (menjaga total bobot tetap `1.0`), lalu membandingkan peringkat terhadap skenario dasar menggunakan **korelasi peringkat Spearman (`rho`)**.
