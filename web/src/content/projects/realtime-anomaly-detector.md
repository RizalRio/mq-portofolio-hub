---
title: "Real-Time Anomaly Detector (Go & WebSocket)"
role: "Solo Backend & Data Developer"
period: "2026"
status: "Prototype"
summary: "Prototipe streaming data real-time dan deteksi anomali statistik (Z-Score) menggunakan Go Goroutines, gorilla/websocket, dan sliding window tanpa library ML berat."
constraints:
  - "Proses statistik in-memory tanpa library machine learning berat"
  - "Mencegah kebocoran memori (OOM) pada stream kontinu dengan sliding window 20 titik"
  - "Mitigasi false positive saat cold start sebelum window terisi cukup"
stack: ["Go (Goroutines)", "gorilla/websocket", "Z-Score Sliding Window", "Vanilla JS + Chart.js"]
relatedNotes: ["002-sliding-window-zscore-tanpa-ml"]
repoUrl: "https://github.com/RizalRio/sq-anomaly-detector"
featured: false
draft: false
---

## Context & Constraints

Proyek `sq-anomaly-detector` dibangun sebagai prototipe untuk mengeksplorasi pemrosesan stream data konkuren di Go dan komunikasi real-time via WebSocket tanpa menarik stack machine learning yang berat.

Kebutuhan dasarnya adalah memproses titik data yang masuk setiap detik, menjaga pemakaian memori tetap konstan saat proses berjalan lama, dan meminimalkan peringatan palsu pada detik-detik awal ketika data historis belum mencukupi.

## Key Architecture Decisions

1. **Pipeline konkuren berbasis Goroutines dan `gorilla/websocket`:**
   Satu Goroutine berperan sebagai generator simulasi data sensor setiap detik, memproses statistik di memori, lalu menyiarkan payload JSON melalui endpoint WebSocket `ws://localhost:8080/stream` ke dashboard browser (Vanilla JS + Chart.js).
2. **Sliding window tetap (20 data point):**
   Alih-alih menumpuk seluruh riwayat data di memori, rata-rata bergerak (*moving average*) dan standar deviasi dihitung hanya dari 20 titik terakhir. Pendekatan ini menjaga jejak memori tetap terkendali selama stream berjalan terus-menerus.
3. **Deteksi Z-Score dengan mitigasi cold start:**
   Evaluasi anomali baru aktif setelah jumlah data mencukupi. Titik data dengan nilai Z-Score melampaui ambang (misalnya `> 3.0` atau `< -3.0`) ditandai sebagai anomali dan disorot berbeda pada grafik real-time. Alasan dan trade-off keputusan ini dicatat pada [ADR-002](/notes/002-sliding-window-zscore-tanpa-ml).

## Outcomes & Known Gaps

**Hasil prototipe:**
- Server Go ringan yang mampu melakukan streaming dan penandaan lonjakan/penurunan tidak wajar secara langsung ke antarmuka web sederhana tanpa framework frontend berat.

**Known gaps (masih berstatus Prototype):**
- Sumber data saat ini masih berupa simulasi internal Goroutine, belum terhubung ke broker atau perangkat sensor eksternal.
- Belum mencakup persistensi event anomali ke database maupun mekanisme autentikasi dan *backpressure* untuk skenario multi-client skala produksi.
- Belum ada rangkaian pengujian otomatis untuk memverifikasi variasi distribusi data ekstrem.
