# Product Requirements Document (PRD) — `satriapiningit.my.id`

**Owner:** Rizal Rio Andrian (Product & Technology Lead)  
**Versi Dokumen:** 1.0 (Final V1 / MVP Blueprint)  
**Status:** Ready for Implementation  
**Terakhir Diperbarui:** 27 Desember 2026

---

## 1. Ringkasan Produk & Tujuan

**`satriapiningit.my.id`** adalah situs *personal hub* yang menggabungkan **portofolio terkurasi**, **engineering notebook (ADR, Note, Essay/Blog)**, dan **kontak profesional** dalam satu antarmuka yang ringan, cepat, dan mudah dipindai.

### Target Pembaca
1. **Hiring Lead / Principal Engineer:** Memindai peran, batasan masalah (*constraints*), dan *engineering judgment* dalam 30–60 detik pertama.
2. **Rekan Engineer / Kolaborator:** Membaca keputusan arsitektur (`ADR`), catatan *debugging*, dan studi kasus teknis.
3. **Founder / Recruiter:** Mencari jalur kontak langsung yang jelas tanpa hambatan.

### Tujuan Utama V1
* Menampilkan posisi karier dan bukti kepemimpinan teknis tanpa memamerkan daftar *tech stack* mentah.
* Mengubah aset yang sudah ada (**WebifyLab** sebagai *Archived Blueprint* dan abstraksi aman peran di **Titian Nusantara**) menjadi studi kasus yang jujur.
* Menyatukan catatan teknis pendek, `ADR`, dan artikel panjang (*essay/blog*) dalam satu wadah agar situs tetap terasa padat dan minim friksi untuk ditulis.

---

## 2. Arsitektur & Batasan Teknis (Constraints)

| Lapisan | V1 — MVP Statis (Wajib) | V2 — Upgrade Dinamis (Opsional) |
| :--- | :--- | :--- |
| **Framework** | **Astro** (`output: 'static'`) + Tailwind CSS | Tetap Astro (tambah mode *hybrid* bila perlu) |
| **Sumber Konten** | Markdown/MDX di Git (*Content Collections* + validasi `zod`) | Tetap Git untuk konten |
| **Backend / API** | Tidak ada (kompilasi statis penuh) | **Cloudflare Pages Functions** (`/functions/api/*`) |
| **Database** | Tidak ada | **Cloudflare D1** (SQLite di *edge*) untuk form kontak / *view counter* |
| **Hosting & DNS** | **Cloudflare Pages** (gratis, DNS diarahkan ke Cloudflare) | Tetap Cloudflare Pages |

**Batasan Domain & Status:**
* Domain utama: `satriapiningit.my.id` (*Personal Hub & Engineering Notebook*).
* Domain pendamping: `webifylab.my.id` (opsional sebagai arsip studi kasus / *blueprint* terpisah).
* Tidak ada klaim infrastruktur VPS aktif untuk WebifyLab; seluruh narasi status harus mencerminkan kondisi aktual.

---

## 3. Spesifikasi Fitur Inti

### Fitur #1: Home / Profile Hub (`/`)

**Tujuan:** Memberi konteks peran, kredibilitas teknis, dan jalur navigasi tercepat ke studi kasus, catatan, serta kontak tanpa *scroll* berlebihan.

**Komponen Wajib V1:**
1. **Hero Ringkas:**
   * Nama, peran saat ini (*Product & Technology Lead*), 1–2 kalimat *positioning* (fokus pada keputusan arsitektur, keandalan, dan efisiensi biaya).
   * 3 tautan aksi cepat: `Projects`, `Notes & ADR`, `Contact`.
2. **Selected Work (Maks. 2–3 item):**
   * Kartu ringkas berisi: Judul, Badge Status (`Active Lead Scope` / `Archived Blueprint`), 1 kalimat konteks masalah/batasan, dan tautan ke studi kasus.
3. **Recent Engineering Notes / ADR (Maks. 3–5 baris):**
   * Daftar minimalis `[Tanggal] [Badge Type] Judul`.
4. **Quick Contact Footer:**
   * Email, GitHub, LinkedIn, dan lokasi umum (`Yogyakarta, Indonesia`).

**Non-Goals V1:**
* Tidak ada *hero banner* penuh layar atau animasi berat.
* Tidak ada *grid* logo *tech stack* panjang.
* Tidak ada *widget* dinamis (*view counter*, *live status*).

**Acceptance Criteria:**
* Pengunjung memahami peran, status proyek, dan cara menghubungi dalam < 30 detik.
* Navigasi utama dapat diakses *above the fold* di *desktop* maupun *mobile*.
* Konsistensi label status antara `/` dan `/projects`.

---

### Fitur #2: Portfolio / Case Studies (`/projects` & `/projects/[id]`)

**Tujuan:** Menyajikan 2–3 studi kasus mendalam yang membuktikan kemampuan membaca masalah, menimbang *trade-off*, dan bertanggung jawab atas keputusan teknis.

**Struktur Halaman:**
* **`/projects`:** Daftar kartu minimalis (Judul, Badge Status, Peran, 1 kalimat ringkasan masalah, tautan detail).
* **`/projects/[id]`:** Template studi kasus terstandar:
  1. **Header & Status Jujur:** Judul, Peran, Periode, Badge Status, Tautan Repo (jika publik).
  2. **Context & Constraints:** Masalah inti + batasan nyata (waktu, biaya, RAM, ukuran tim).
  3. **Key Architecture Decisions:** Ringkasan 1–2 keputusan terpenting + *cross-link* ke **ADR terkait** di `/notes`.
  4. **Outcomes / Known Gaps:** Hasil nyata **dan** utang teknis/batasan yang sengaja belum ditangani.
  5. **Visual Ringkas (Opsional):** 1 diagram alur arsitektur (SVG/Mermaid ringan), bukan galeri UI penuh.

**Non-Goals V1:**
* Tidak ada filter/pencarian kompleks di `/projects`.
* Tidak ada *screenshot* dashboard internal atau skema database sensitif milik Titian Nusantara.
* Tidak ada metrik karangan; jika tidak ada angka *benchmark* nyata, fokus pada *constraints* dan keputusan desain.

**Acceptance Criteria:**
* Minimal **2 studi kasus** tayang di V1: `WebifyLab` (*Archived Blueprint*) dan abstraksi aman peran di `Titian Nusantara` (*Product & Tech Lead Scope*).
* Setiap studi kasus memiliki tautan silang ke minimal 1 catatan/ADR di `/notes`.
* Seluruh informasi internal perusahaan sudah disanitasi sebelum *publish*.

---

### Fitur #3: Engineering Notes, ADR & Blog (`/notes` & `/notes/[id]`)

**Tujuan:** Menyatukan catatan teknis pendek (`note`), keputusan arsitektur (`adr`), dan artikel panjang (`essay`/blog) dalam satu koleksi agar situs terasa padat dan mudah diperbarui.

**Struktur Halaman:**
* **`/notes`:** Bar filter *type* (`All`, `ADR`, `Note`, `Essay`) + filter *tag* opsional, diikuti daftar urut tanggal terbaru: `[Tanggal] [Badge Type] [Status jika ADR] Judul`.
* **`/notes/[id]`:** Halaman baca yang fokus pada tipografi, metadata header, *table of contents* otomatis (untuk tulisan panjang), dan tautan balik ke `/projects` jika terkait.

**Skema Content Collections (`web/src/content.config.ts` — Astro 7+):**
```typescript
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z
    .object({
      title: z.string(),
      type: z.enum(['adr', 'note', 'essay']),
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      summary: z.string().max(180),
      tags: z.array(z.string()).default([]),
      project: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),

      // Khusus untuk type: 'adr'
      adrId: z.string().optional(),
      adrStatus: z
        .enum(['Proposed', 'Accepted', 'Deprecated', 'Superseded'])
        .optional(),
    })
    .superRefine((data, ctx) => {
      if (data.type === 'adr') {
        if (!data.adrId) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['adrId'],
            message: 'adrId wajib diisi untuk type: "adr".',
          });
        }
        if (!data.adrStatus) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['adrStatus'],
            message: 'adrStatus wajib diisi untuk type: "adr".',
          });
        }
      }
    }),
});

export const collections = { notes };
```

**Aturan Filter & Tampilan:**
* Filter `All / ADR / Note / Essay` dan *tag* dikerjakan menggunakan **vanilla JS ringan** via atribut `data-type` dan `data-tags` tanpa *library* eksternal.
* File dengan `draft: true` otomatis disaring saat *build* produksi.

**Non-Goals V1:**
* Tidak ada komentar, *like*, atau *view counter* di V1.
* Tidak ada *full-text search* kompleks di V1.

**Acceptance Criteria:**
* Minimal **3 tulisan awal** tayang saat rilis: 1 `adr` (misal `ADR-001` WebifyLab), 1 `note` teknis singkat, dan 1 `essay`.
* Filter tipe bekerja instan tanpa *reload* halaman.
* Setiap `adr` menampilkan `adrId` dan `adrStatus` secara jelas.

---

### Fitur #4: Contact & Interaksi (`/contact`)

**Tujuan:** Memudahkan pengunjung menghubungi Rizal untuk diskusi teknis, peluang karier, atau kolaborasi dengan hambatan seminimal mungkin.

**Pembagian Scope:**
* **V1 (MVP Statis):**
  * Context bar singkat (topik diskusi yang terbuka + lokasi umum `Yogyakarta, Indonesia`).
  * Tautan langsung: **Email** (`mailto:` + tombol *Copy Email* via vanilla JS), **LinkedIn**, dan **GitHub**.
* **V2 (Upgrade Dinamis — Opsional):**
  * Form kontak (`name`, `email`, `topic`, `message`) yang dikirim ke **Cloudflare Pages Functions** (`/api/contact`).
  * Penyimpanan ke **Cloudflare D1** dengan proteksi anti-spam **Cloudflare Turnstile** dan validasi *server-side* (field wajib, batas panjang karakter).

**Skema SQL D1 (Rencana V2):**
```sql
CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  topic TEXT NOT NULL DEFAULT 'General',
  message TEXT NOT NULL,
  turnstile_verified INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON contact_messages (created_at DESC);
```

**Non-Goals:**
* Tidak ada *live chat widget*.
* Tidak ada nomor WhatsApp publik.
* Tidak ada form kontak *dummy* tanpa *backend* penyimpanan di V1.

**Acceptance Criteria:**
* Email, LinkedIn, dan GitHub dapat diakses dalam 1 klik dari `/` (footer) maupun `/contact`.
* Tombol *Copy Email* berfungsi di *desktop* dan *mobile* dengan indikator umpan balik (`Tersalin!`).

---

## 4. Rencana Eksekusi & Urutan Rilis

1. **Setup Layout & Skema:** Pasang Tailwind CSS pada proyek Astro di `web/`, buat `BaseLayout.astro`, tipografi bersih (`Inter` + `JetBrains Mono`), dan skema `web/src/content.config.ts`.
2. **Implementasi Halaman V1:** Bangun `/`, `/projects`, `/projects/[id]`, `/notes`, `/notes/[id]`, dan `/contact`.
3. **Pengisian Konten Awal (MVP):**
   * 2 studi kasus (`WebifyLab`, `Titian Nusantara — sanitized`).
   * 3 tulisan di `/notes` (1 `ADR`, 1 `Note`, 1 `Essay`).
4. **Deploy ke Cloudflare Pages:** Hubungkan repositori GitHub dengan root directory `web/`, jalankan `npm run build` (output `web/dist/`), dan arahkan custom domain `satriapiningit.my.id`.
5. **Iterasi V2 (Setelah V1 Stabil):** Pertimbangkan penambahan *view counter*, form kontak D1 + Turnstile, RSS feed (`@astrojs/rss`), atau pemisahan menu `/blog` jika jumlah *essay* sudah > 10 artikel.