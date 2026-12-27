---
title: "Sliding Window 20 Titik dan Z-Score Tanpa Library ML"
type: "adr"
date: 2026-07-26
summary: "Menggunakan statistik Z-Score di atas sliding window tetap (20 titik) pada Go agar deteksi anomali real-time hemat memori tanpa dependency ML berat."
tags: ["golang", "streaming", "architecture"]
project: "Real-Time Anomaly Detector"
adrId: "ADR-002"
adrStatus: "Accepted"
featured: false
draft: false
---

## Context

Pada prototipe **Real-Time Anomaly Detector** (`sq-anomaly-detector`), kebutuhan utamanya adalah mendeteksi lonjakan atau penurunan tidak wajar dari stream data sensor per detik secara real-time di Go.

Dua masalah umum muncul pada skenario ini: pertama, menarik runtime machine learning (Python/TensorFlow/ONNX) akan membesar-besarkan ukuran layanan dan kompleksitas operasional; kedua, menyimpan seluruh riwayat titik data di memori berisiko memicu kebocoran memori (OOM) jika stream berjalan terus-menerus.

## Decision

Menggunakan perhitungan statistik **Z-Score (Standard Score)** langsung di Go di atas **sliding window berukuran tetap (20 titik data terakhir)**, dengan mitigasi *cold start* sebelum window terisi cukup dan ambang anomali `|Z| > 3.0`.

```go
// Contoh pola evaluasi sliding window tetap di Go
func isAnomaly(window []float64, value, threshold float64) (float64, bool) {
    if len(window) < 20 {
        return 0, false // cold-start mitigation
    }
    var sum float64
    for _, v := range window {
        sum += v
    }
    mean := sum / float64(len(window))

    var variance float64
    for _, v := range window {
        diff := v - mean
        variance += diff * diff
    }
    stdDev := math.Sqrt(variance / float64(len(window)))
    if stdDev == 0 {
        return 0, false
    }
    z := (value - mean) / stdDev
    return z, math.Abs(z) > threshold
}
```

## Consequences

- **Jejak memori konstan:** Ukuran slice window tidak pernah melewati 20 elemen meskipun proses streaming berjalan dalam waktu lama.
- **Deploy tunggal dan ringan:** Seluruh proses statistik dan penyiaran WebSocket berjalan dalam satu binary Go tanpa layanan inferensi eksternal.
- **False positive awal berkurang:** Data yang masuk saat window belum penuh tidak langsung memicu alarm anomali.

## Trade-offs & Upgrade Path

Z-Score mengasumsikan distribusi nilai di dalam window relatif normal dan tidak menangkap pola musiman jangka panjang (*seasonality*). Jika kebutuhan nanti bergeser ke data produksi multi-sensor dengan tren berkala, jalur peningkatannya adalah:

1. Mengganti rata-rata sederhana dengan **Exponentially Weighted Moving Average (EWMA)** atau **MAD (Modified Z-Score)** agar lebih tahan terhadap *outlier* beruntun.
2. Memisahkan penyimpanan histori anomali ke time-series store atau PostgreSQL sebelum mempertimbangkan model machine learning khusus.
