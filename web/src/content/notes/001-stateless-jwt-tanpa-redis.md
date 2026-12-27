---
title: "Stateless JWT Tanpa Redis Session Store"
type: "adr"
date: 2026-10-18
summary: "Menggunakan JWT + bcrypt tanpa Redis untuk menekan penggunaan memori di server spesifikasi kecil."
tags: ["auth", "jwt", "architecture"]
project: "WebifyLab"
adrId: "ADR-001"
adrStatus: "Accepted"
featured: true
draft: false
---

Catatan keputusan arsitektur ini mendokumentasikan pilihan stateless JWT untuk menjaga jejak memori tetap rendah pada target server 1 vCPU / 1 GB RAM.

Halaman ADR lengkap akan hadir pada Milestone 2.
