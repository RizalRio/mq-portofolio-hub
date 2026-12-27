# Architecture Document — `satriapiningit.my.id`

**Owner:** Rizal Rio Andrian (Product & Technology Lead)  
**Versi Dokumen:** 1.0 (V1 Static Baseline + V2 Expansion Plan)  
**Status:** Approved for Implementation  
**Terakhir Diperbarui:** 27 Desember 2026  

---

## 1. Tujuan Arsitektur & Prinsip Utama

Arsitektur **`satriapiningit.my.id`** dirancang untuk mendukung `PRD.md` dengan prinsip **zero-runtime complexity untuk V1**, biaya operasional nol (tanpa VPS aktif), dan batas modul yang jelas agar siap diperluas ke **V2** tanpa membongkar ulang halaman antarmuka.

Prinsip inti:
* **Content-First & Fail-Fast:** Konten dikelola di Git sebagai Markdown/MDX dan divalidasi saat *build* menggunakan skema `zod` di Astro Content Collections.
* **Minimal Client JS:** Halaman utama, studi kasus, dan catatan teknis dirender statis; interaksi ringan (filter `/notes` dan *copy email* di `/contact`) memakai *vanilla JS*.
* **Jujur Secara Operasional:** Tidak ada klaim infrastruktur aktif yang sudah tidak berjalan (misalnya VPS WebifyLab yang sudah dihentikan).

---

## 2. Topologi Sistem (V1 Statis → V2 Hybrid)

| Lapisan | V1 — MVP Statis (Wajib) | V2 — Upgrade Dinamis (Opsional) |
| :--- | :--- | :--- |
| **DNS & Edge** | Cloudflare DNS (nameserver dari Rumahweb) + SSL otomatis | Tambah Cloudflare Turnstile & WAF Rate Limit |
| **Presentation & Build** | **Astro** (`output: 'static'`) + Tailwind CSS | Tetap Astro (mode *static* + endpoint *serverless*) |
| **Data & Konten** | File `.md`/`.mdx` di Git (**Content Collections** + skema `zod`) | Tambah **Cloudflare D1** (SQLite di *edge*) untuk data dinamis |
| **Compute / API** | Tidak ada (0 *backend runtime*) | **Cloudflare Pages Functions** (`/functions/api/*`) |
| **CI/CD & Hosting** | GitHub → Cloudflare Pages auto-deploy (root `web/`, `npm run build` → `web/dist/`) | Sama + konfigurasi *binding* `env.DB` di dashboard Pages |

---

## 3. Struktur Direktori

```text
mq-portfolio-hub/
├── docs/                       # PRD, ARCHITECTURE, DESIGN, SCHEMA
├── web/                        # Proyek Astro 7+
│   ├── public/
│   │   ├── favicon.svg
│   │   └── diagrams/           # Diagram SVG/gambar arsitektur ringan
│   ├── src/
│   │   ├── content/
│   │   │   ├── projects/       # Studi kasus (WebifyLab, Titian Nusantara sanitized)
│   │   │   └── notes/          # Gabungan ADR, Note, dan Essay/Blog
│   │   ├── components/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── Badge.astro     # Badge status proyek & tipe note
│   │   ├── layouts/
│   │   │   └── BaseLayout.astro
│   │   ├── pages/
│   │   │   ├── index.astro     # Fitur #1: Home / Profile Hub
│   │   │   ├── contact.astro   # Fitur #4: Contact V1
│   │   │   ├── projects/
│   │   │   │   ├── index.astro
│   │   │   │   └── [id].astro
│   │   │   └── notes/
│   │   │       ├── index.astro
│   │   │       └── [id].astro
│   │   ├── styles/
│   │   │   └── global.css
│   │   └── content.config.ts   # Skema Zod untuk projects & notes
│   ├── astro.config.mjs
│   ├── package.json
│   └── tsconfig.json
├── Makefile                    # Perintah kerja dev/build/clean dari root
└── README.md
```

*(Rencana V2 menambahkan folder `functions/api/` untuk Pages Functions serta migrasi/skema SQL D1.)*

---

## 4. Alur Build & Runtime

### 4.1 Build-Time Pipeline (V1)
1. `git push` ke branch `main` memicu *build* di Cloudflare Pages (root directory `web/`).
2. Astro memuat koleksi `projects` dan `notes` (`draft: false` untuk produksi).
3. Skema `zod` di `web/src/content.config.ts` memvalidasi *frontmatter* (tanggal, enum status, `adrId`, batas panjang ringkasan). Kesalahan skema menggagalkan *build* sebelum rilis.
4. Astro menghasilkan aset statis di `web/dist/` dan mendistribusikannya ke *edge* CDN Cloudflare.

### 4.2 Client-Side Interactivity (V1)
* **Filter `/notes`:** Seluruh entri dirender saat *build* dengan atribut `data-type` dan `data-tags`. Penyaringan `All / ADR / Note / Essay` dan *tag* dilakukan di *browser* menggunakan *vanilla JS* ringan tanpa *request* jaringan.
* **Copy Email (`/contact`):** Menggunakan `navigator.clipboard.writeText()` dengan *feedback* status (`Tersalin!`).

### 4.3 Runtime Pipeline (V2 — Opsional)
1. Pengguna mengirim form kontak di `/contact` via `POST /api/contact`.
2. **Cloudflare Pages Functions** memvalidasi input (field wajib, batas panjang karakter) dan memverifikasi token **Cloudflare Turnstile**.
3. Data disimpan ke tabel `contact_messages` di **Cloudflare D1** menggunakan *prepared statement* (`env.DB.prepare(...).bind(...)`).

---

## 5. Kontrak Data & Skema Konten

### 5.1 Content Collections (`web/src/content.config.ts`)
* **`projects`:** `title`, `role`, `period`, `status` (`Active Lead Scope` | `Archived Blueprint` | `Prototype`), `summary`, `constraints`, `stack`, `relatedNotes` (opsional), `repoUrl` (opsional), `featured`, `draft`.
* **`notes`:** `title`, `type` (`adr` | `note` | `essay`), `date`, `updatedDate` (opsional), `summary` (maks 180 karakter), `tags`, `project` (opsional), `featured`, `draft`, serta field wajib khusus ADR (`.superRefine`): `adrId` dan `adrStatus` (`Proposed` | `Accepted` | `Deprecated` | `Superseded`).

### 5.2 Skema SQL Cloudflare D1 (Rencana V2)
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

CREATE TABLE IF NOT EXISTS page_views (
  slug TEXT PRIMARY KEY,
  views INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

---

## 6. Architecture Decision Records (ADR Awal)

### ADR-A01: Git sebagai CMS & Penyimpanan Konten V1
* **Status:** Accepted  
* **Context:** Konten portofolio, studi kasus, dan ADR berubah bertahap dan membutuhkan riwayat revisi yang dapat diaudit.  
* **Decision:** Menyimpan seluruh konten sebagai file `.md`/`.mdx` di repositori Git dan merendernya saat *build*.  
* **Consequences:** *Version control* gratis dan *zero database ops*; *trade-off*-nya adalah publikasi membutuhkan `git commit & push` (tanpa editor WYSIWYG di *browser*).

### ADR-A02: Astro Static Output dibanding Next.js App Router
* **Status:** Accepted  
* **Context:** Kebutuhan utama V1 adalah keterbacaan teks, latensi rendah, dan biaya nol tanpa menyewa server aplikasi.  
* **Decision:** Menggunakan Astro dengan `output: 'static'` dan Tailwind CSS.  
* **Consequences:** *Bundle* JS minimal dan *build* cepat; jika di masa depan butuh fitur aplikasi React yang kompleks, modul terpisah dapat dibangun di luar situs utama.

### ADR-A03: Konsolidasi `ADR`, `Note`, dan `Essay` di `/notes`
* **Status:** Accepted  
* **Context:** Memecah tulisan awal ke terlalu banyak rute (`/blog`, `/notes`, `/adr`) berisiko membuat halaman terasa kosong.  
* **Decision:** Menyatukan ketiganya dalam koleksi `notes` dengan pembeda `type` dan filter di sisi *client*.  
* **Consequences:** Navigasi lebih ringkas dan friksi menulis lebih rendah; pemisahan rute baru dipertimbangkan jika jumlah `essay` > 10 artikel.

### ADR-A04: Menunda Form Kontak Dinamis (D1 + Turnstile) ke V2
* **Status:** Accepted  
* **Context:** V1 membutuhkan jalur komunikasi cepat tanpa menambah beban moderasi spam atau perawatan database sejak hari pertama.  
* **Decision:** Merilis `/contact` V1 dengan tautan langsung (`mailto:` + *copy email*, LinkedIn, GitHub) dan menunda `/functions/api/contact` + D1 ke V2.  
* **Consequences:** Mengurangi permukaan serangan dan *maintenance* di awal; *trade-off*-nya belum ada pesan terstruktur yang tersimpan langsung di situs.

---

## 7. Keamanan, Privasi & Sanitasi Konten

* **Sanitasi Proyek Kantor:** Studi kasus terkait **Titian Nusantara** hanya memuat abstraksi peran, batasan domain, dan *trade-off* umum—tanpa kredensial, skema internal, atau kode rahasia.
* **Status Jujur:** Arsip **WebifyLab** ditandai `Archived Blueprint` tanpa klaim VPS aktif.
* **Proteksi V2:** Endpoint di `/functions/api/*` wajib menerapkan validasi skema, batas panjang *payload*, verifikasi Turnstile, dan *rate limiting* di level edge Cloudflare.