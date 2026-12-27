---
title: "Alur Kerja Product & Tech Lead di Era AI"
type: "essay"
date: 2026-12-20
summary: "Memanfaatkan AI sebagai akselerator tanpa menyerahkan spesifikasi, verifikasi, dan keputusan arsitektur."
tags: ["ai-workflow", "tech-lead", "engineering"]
project: "Titian Nusantara"
featured: false
draft: false
---

## AI Sebagai Akselerator, Bukan Pemilik Spesifikasi

Kehadiran asisten coding AI mengubah kecepatan eksekusi secara drastis: draf komponen, skrip migrasi, hingga perapian dokumentasi bisa selesai dalam hitungan menit. Namun ada satu jebakan yang sering muncul ketika tim terlalu cepat menyerahkan konteks ke AI: masalah yang sebenarnya ingin diselesaikan menjadi kabur.

Sebelum menulis prompt implementasi, kebiasaan yang paling banyak menghemat waktu adalah menuliskan spesifikasi singkat terlebih dahulu. Siapa pembacanya, batasan apa yang tidak boleh dilanggar, dan seperti apa kondisi "selesai" yang dapat diuji. Tanpa pegangan itu, kode yang cepat dihasilkan hanya mempercepat laju perubahan yang arahnya tidak pasti.

## Menjaga Batas Arsitektur dan Review

AI cenderung menyarankan abstraksi baru atau dependency tambahan karena pola tersebut sering muncul di materi latih. Di sisi lain, tugas Product & Tech Lead justru menjaga kode tetap ringkas, mudah dibaca oleh anggota tim lain, dan sepadan dengan skala masalah hari ini.

Tiga pertanyaan sederhana membantu saat meninjau hasil generasi AI:

- Apakah masalah ini benar-benar butuh lapisan abstraksi atau package baru?
- Apakah perubahan menyentuh batas keamanan, validasi input, atau data sensitif yang harus ditinjau manual?
- Apakah gaya kode dan konvensi struktur tetap konsisten dengan repositori yang sudah ada?

## Verifikasi Berbasis Bukti

Draf yang terlihat rapi bukan berarti siap rilis. Setiap perubahan penting tetap melewati verifikasi nyata: build berjalan tanpa error, skema data menolak input yang tidak valid, dan alur antarmuka diuji langsung pada ukuran layar desktop maupun mobile.

Dalam pengembangan situs `satriapiningit.my.id` sendiri, uji browser langsung sempat menemukan overflow header pada lebar layar `390px` yang lolos dari inspeksi kode sekilas. Temuan kecil seperti itu menjadi pengingat bahwa pemeriksaan runtime selalu lebih jujur dibanding asumsi.

## Penutup

AI sangat efektif untuk memangkas pekerjaan repetitif dan membantu mengeksplorasi alternatif desain. Meski begitu, arah produk, keputusan trade-off arsitektur, dan tanggung jawab atas kualitas hasil akhir tetap berada di tangan manusia yang merawat sistem tersebut.
