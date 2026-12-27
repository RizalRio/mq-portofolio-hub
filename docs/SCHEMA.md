# Schema Specification — `satriapiningit.my.id`

**Owner:** Rizal Rio Andrian (Product & Technology Lead)  
**Versi Dokumen:** 1.0 (V1 Content Collections + V2 Cloudflare D1 DDL)  
**Status:** Ready for Implementation  
**Terakhir Diperbarui:** 27 Desember 2026

---

## 1. Gambaran Umum

Skema data **`satriapiningit.my.id`** dipisahkan menjadi dua lapisan yang selaras dengan `PRD.md` dan `ARCHITECTURE.md`:

1. **Lapisan V1 (Build-Time — Astro Content Collections + Zod):** Memvalidasi file Markdown/MDX untuk koleksi `projects` (studi kasus) dan `notes` (gabungan `adr`, `note`, dan `essay`) saat *build*.
2. **Lapisan V2 (Runtime — Cloudflare D1 / SQLite):** Disiapkan sebagai *blueprint* DDL untuk fitur dinamis opsional (`contact_messages` dan `page_views`).

---

## 2. Skema Konten V1 (`web/src/content.config.ts`)

```typescript
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    period: z.string(), // Contoh: "2026" atau "2026 - Present"
    status: z.enum(['Active Lead Scope', 'Archived Blueprint', 'Prototype']),
    summary: z.string().max(220),
    constraints: z.array(z.string()).min(1),
    stack: z.array(z.string()).default([]),
    relatedNotes: z.array(z.string()).default([]), // ID/slug ADR atau note terkait
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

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
      project: z.string().optional(), // Contoh: "WebifyLab" atau "Titian Nusantara"
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),

      // Field khusus untuk type: 'adr'
      adrId: z.string().optional(), // Contoh: "ADR-001"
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

export const collections = { projects, notes };
```

*(Path `base` pada `glob()` bersifat relatif terhadap root proyek Astro di `web/`.)*

### Aturan Validasi Penting
* **Status Jujur Proyek:** Label `Archived Blueprint` digunakan untuk arsip tanpa VPS aktif (seperti **WebifyLab**), sedangkan `Active Lead Scope` digunakan untuk abstraksi aman peran kepemimpinan teknis (seperti di **Titian Nusantara**).
* **Konsistensi ADR:** Jika `type === 'adr'`, wajib mengisi `adrId` dan `adrStatus` agar badge keputusan tampil jelas di `/notes` dan halaman detail.
* **Relasi Silang (`projects` ↔ `notes`):** Field `relatedNotes` menyimpan daftar ID/slug catatan atau ADR terkait untuk dirender sebagai tautan silang saat *build*.
* **Filter Produksi:** Semua file dengan `draft: true` otomatis disaring saat *build* produksi.

---

## 3. Contoh Frontmatter Valid

### 3.1 Studi Kasus (`web/src/content/projects/webifylab-blueprint.md`)

```yaml
---
title: "WebifyLab — Reference Blueprint"
role: "Solo Architect & Developer"
period: "2026"
status: "Archived Blueprint"
summary: "Cetak biru arsitektur monorepo Go, PostgreSQL, dan Next.js standalone yang dirancang hemat memori untuk server spesifikasi kecil."
constraints:
  - "Dirancang untuk server 1 vCPU / 1 GB RAM"
  - "Status arsip: VPS sudah tidak aktif"
stack: ["Go (Gin/GORM)", "PostgreSQL", "Next.js Standalone"]
relatedNotes: ["001-stateless-jwt-tanpa-redis"]
featured: true
draft: false
---
```

### 3.2 Architecture Decision Record (`web/src/content/notes/001-stateless-jwt-tanpa-redis.md`)

```yaml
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
```

### 3.3 Essay / Blog (`web/src/content/notes/pragmatic-ai-engineering.md`)

```yaml
---
title: "Alur Kerja Product & Tech Lead di Era AI"
type: "essay"
date: 2026-12-20
summary: "Memanfaatkan AI sebagai akselerator tanpa menyerahkan spesifikasi, verifikasi, dan keputusan arsitektur."
tags: ["ai-workflow", "tech-lead", "engineering"]
featured: false
draft: false
---
```

---

## 4. Skema Database V2 — Cloudflare D1 (`schema.sql`)

Skema SQLite di bawah ini **belum dijalankan pada V1** dan baru diaktifkan saat fitur dinamis via **Cloudflare Pages Functions** (`/functions/api/*`) mulai digunakan.

```sql
-- Tabel pesan kontak (V2 /api/contact)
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

-- Tabel opsional penghitung kunjungan artikel (V2)
CREATE TABLE IF NOT EXISTS page_views (
  slug TEXT PRIMARY KEY,
  views INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```

### Catatan Keamanan V2
* Gunakan *prepared statement* (`env.DB.prepare(...).bind(...)`) untuk seluruh operasi tulis/baca ke D1.
* Terapkan validasi field wajib, batas panjang karakter (misal `message` maksimal 2.000 karakter), dan verifikasi token **Cloudflare Turnstile** di *endpoint* `/api/contact`.
* Tambahkan *rate limiting* di level edge Cloudflare untuk mencegah *flood* pada *endpoint* publik.

---

## 5. Keputusan Desain Skema

* **Tanpa relasi SQL untuk `projects` ↔ `notes` di V1:** Konten dikelola di repositori Git; *array* slug pada *frontmatter* cukup untuk menghasilkan tautan silang saat *build* tanpa biaya *runtime query*.
* **Satu tabel `notes` untuk `adr`, `note`, dan `essay`:** Menjaga kesederhanaan skema dan mencegah fragmentasi rute saat jumlah tulisan masih berkembang.