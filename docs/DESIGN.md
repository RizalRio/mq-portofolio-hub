# Design System Specification — `satriapiningit.my.id`

**Owner:** Rizal Rio Andrian (Product & Technology Lead)  
**Versi Dokumen:** 1.0 (Editorial Developer Minimalism)  
**Status:** Ready for Implementation  
**Terakhir Diperbarui:** 27 Desember 2026  

---

## 1. Prinsip Desain

Desain **`satriapiningit.my.id`** mengusung pendekatan **Editorial Developer Minimalism**: bersih, fokus pada keterbacaan teks panjang (`ADR`, *essay*, dan studi kasus), dan terasa seperti *engineering notebook* profesional—bukan template portofolio penuh animasi.

* **Scanning-First:** Informasi peran, status proyek, dan keputusan arsitektur harus terbaca dalam 30–60 detik pertama.
* **Zero-Bloat:** Hindari *hero banner* penuh layar, *parallax*, *particle background*, atau *widget* pihak ketiga yang menunda *first paint*.
* **Konsistensi Lintas Domain:** Token warna dan tipografi ini dapat dipakai ulang untuk arsip studi kasus di `webifylab.my.id` agar keduanya terasa satu keluarga.

---

## 2. Token Warna (Light & Dark Mode)

Gunakan palet netral dengan satu warna aksen terukur (`teal`) agar mata fokus pada teks dan *badge* status tetap mudah dibedakan.

| Peran Token | CSS Variable | Light Mode (Default) | Dark Mode (Opsional) | Kegunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Background** | `--bg-primary` | `#FAFAFA` | `#0B0F17` | Latar utama halaman |
| **Surface / Card** | `--bg-surface` | `#F4F4F5` | `#161E2E` | Kartu proyek, *callout*, blok kutipan |
| **Text Primary** | `--text-primary` | `#18181B` | `#E2E8F0` | Judul & paragraf isi |
| **Text Muted** | `--text-muted` | `#52525B` | `#94A3B8` | Tanggal, metadata, *breadcrumb* |
| **Border** | `--border-subtle` | `#E4E4E7` | `#1E293B` | Garis pemisah tipis (`1px`) |
| **Accent** | `--accent` | `#0F766E` | `#2DD4BF` | Tautan aktif, fokus keyboard, filter terpilih |

### Implementasi CSS Variables (`web/src/styles/global.css`)

```css
:root {
  --bg-primary: #fafafa;
  --bg-surface: #f4f4f5;
  --text-primary: #18181b;
  --text-muted: #52525b;
  --border-subtle: #e4e4e7;
  --accent: #0f766e;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg-primary: #0b0f17;
    --bg-surface: #161e2e;
    --text-primary: #e2e8f0;
    --text-muted: #94a3b8;
    --border-subtle: #1e293b;
    --accent: #2dd4bf;
  }
}
```

---

## 3. Tipografi & Skala Baca

| Peran | Font Family | Ukuran | Line Height | Kegunaan |
| :--- | :--- | :--- | :--- | :--- |
| **UI & Prose** | `Inter`, system-ui, sans-serif | `16px–18px` (`1.125rem`) | `1.7`–`1.75` | Paragraf studi kasus, *essay*, navigasi |
| **Headings** | `Inter`, system-ui, sans-serif | `H1`: `2rem`, `H2`: `1.375rem`, `H3`: `1.125rem` | `1.25`–`1.35` | Hierarki konten (`font-weight: 600–700`) |
| **Mono / Metadata** | `JetBrains Mono`, ui-monospace, monospace | `0.75rem–0.875rem` | `1.5` | `ADR-001`, tanggal ISO, *tag*, badge status, kode |

**Aturan Lebar Kolom:**
* Kontainer utama halaman: `max-w-3xl` (`~768px`) dengan *padding* horizontal responsif (`px-5 md:px-6`).
* Panjang baris teks bacaan (*prose*): `65ch–72ch` agar nyaman dipindai di layar *desktop*.

---

## 4. Aturan Badge Status & Tipe Konten

Seluruh *badge* menggunakan font `monospace`, ukuran `0.75rem`, *border-radius* kecil (`4px–6px`), dan label yang konsisten dengan skema `SCHEMA.md`.

| Nilai Enum (`SCHEMA.md`) | Gaya Visual (Light / Dark) | Makna |
| :--- | :--- | :--- |
| `Active Lead Scope` / `Accepted` | Latar transparan *teal*, *border* & teks `--accent` | Aktif dijalankan atau keputusan telah diterima |
| `Archived Blueprint` / `Deprecated` | Latar `--bg-surface`, *border* `--border-subtle`, teks `--text-muted` | Arsip jujur tanpa klaim server aktif / sudah digantikan |
| `Proposed` / `Prototype` / `Draft` | Aksen *amber* lembut (`#B45309` light / `#FBBF24` dark) | Sedang diuji, belum final |
| `Superseded` | Latar abu-abu netral, teks dicoret tipis atau *muted* | Sudah digantikan ADR lain |
| Tipe: `ADR`, `Note`, `Essay` | *Tag* netral *uppercase* / *title case* kecil di sisi kiri judul | Membedakan jenis tulisan di `/notes` |

---

## 5. Layout Tiap Halaman

### 5.1 Header & Footer (Global)
* **Header (Single-Row):** Kiri: `satriapiningit.my.id` (tautan ke `/`). Kanan: `Projects`, `Notes`, `Contact` (opsional ikon toggle tema ringan).
* **Footer:** Garis pemisah tipis `1px`, tautan cepat (Email, GitHub, LinkedIn), dan lokasi umum (`Yogyakarta, Indonesia`).

### 5.2 Home (`/`) — *Scanning-First*
1. **Hero Ringkas:** Nama, peran (*Product & Technology Lead*), 2 kalimat *positioning*, dan 3 tautan aksi (`Projects`, `Notes & ADR`, `Contact`).
2. **Selected Work:** 2 kartu ringan (**WebifyLab** *Archived Blueprint* & abstraksi aman **Titian Nusantara**) berisi judul, badge status, dan 1 kalimat batasan masalah.
3. **Latest Notes & ADR:** 3–5 baris minimalis `[Tanggal] [Badge] Judul`.

### 5.3 Portfolio / Case Studies (`/projects` & `/projects/[id]`)
* **`/projects`:** Daftar vertikal kartu studi kasus tanpa filter kompleks.
* **`/projects/[id]`:** Header metadata (`Role`, `Period`, `Status`, `Repo`) diikuti seksi berurutan: *Context & Constraints*, *Key Architecture Decisions* (*cross-link* ke ADR), *Outcomes & Known Gaps*, dan diagram SVG ringan bila ada.

### 5.4 Engineering Notes, ADR & Blog (`/notes` & `/notes/[id]`)
* **`/notes`:** Bar filter *type* (`All`, `ADR`, `Note`, `Essay`) + *tag* opsional di bagian atas, diikuti daftar baris urut tanggal terbaru.
* **`/notes/[id]`:** Kolom baca tunggal (`65ch–72ch`), metadata header (`date`, `type`, `adrId`, `adrStatus`), isi Markdown/MDX, dan tautan kembali ke studi kasus terkait.

### 5.5 Contact (`/contact`)
* Tata letak 1 kolom fokus: kalimat konteks diskusi terbuka, daftar tautan langsung (Email + tombol *Copy Email* dengan umpan balik `Tersalin!`, LinkedIn, GitHub).
* Area cadangan bersih di bawah tautan untuk integrasi form kontak **Cloudflare Pages Functions + D1 + Turnstile** pada V2.

---

## 6. Aksesibilitas & Kualitas Visual

* **Kontras:** Minimal rasio kontras WCAG AA untuk seluruh teks utama maupun *muted*.
* **Fokus Keyboard:** Semua tautan, tombol filter, dan tombol *copy* wajib menampilkan *focus ring* (`outline: 2px solid var(--accent); outline-offset: 2px`).
* **Hierarki Heading:** Hanya satu `<h1>` per halaman, berurutan ke `<h2>` dan `<h3>`.
* **Diagram & Media:** Simpan diagram arsitektur dalam format SVG ringan di `web/public/diagrams/` dengan teks terbaca pada Light maupun Dark Mode.