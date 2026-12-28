# satriapiningit.my.id

Personal hub, portofolio studi kasus terkurasi, dan *engineering notebook* (`ADR`, `Note`, `Essay`) milik **Rizal Rio Andrian**.

## Prasyarat

- **Node.js** `>= 22.23.4`
- **npm**
- **make** (opsional, untuk pintasan perintah dari root)

## Stack V1

- **Framework:** Astro 7 (`output: 'static'`) + Content Collections (`zod`)
- **Styling:** Tailwind CSS *(tahap setup layout)*
- **Hosting:** Cloudflare Pages (statis, tanpa VPS aktif)

## Struktur Direktori

```text
mq-portfolio-hub/
├── docs/       # Spesifikasi PRD, Architecture, Design, dan Schema
├── web/        # Aplikasi Astro 7+
├── Makefile    # Pintasan perintah dev, build, dan clean
└── README.md
```

## Perintah Kerja

Jalankan dari root repositori:

```sh
make help     # Lihat daftar target
make install  # Install dependency di web/
make dev      # Jalankan dev server Astro
make build    # Build statis ke web/dist/
make preview  # Preview hasil build produksi
make sync     # Generate ulang tipe Astro Content Collections
make clean                        # Hapus web/dist/
make new-note TITLE="Judul"       # Buat draf note baru di web/src/content/notes/
make new-adr TITLE="Judul"        # Buat draf ADR bernomor urut berikutnya
make new-essay TITLE="Judul"      # Buat draf essay baru
```

Tanpa `make`, jalankan perintah `npm --prefix web run <dev|build|preview>`.

## Dokumentasi

- [PRD](docs/PRD.md) — Tujuan produk, fitur inti, dan rencana rilis
- [Architecture](docs/ARCHITECTURE.md) — Topologi V1/V2, struktur direktori, dan ADR awal
- [Design](docs/DESIGN.md) — Token warna, tipografi, badge status, dan layout halaman
- [Schema](docs/SCHEMA.md) — Skema Content Collections V1 dan DDL Cloudflare D1 V2

## Deploy (Cloudflare Workers Static Assets)

- **Konfigurasi:** [web/wrangler.jsonc](web/wrangler.jsonc) (`name: mq-portofolio-hub`, `assets.directory: ./dist`, `not_found_handling: 404-page`)
- **Node.js:** `24` (dipin lewat `web/.node-version`)
- **Root directory:** `web`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy` *(untuk Cloudflare Pages klasik: tanpa Deploy command, cukup isi `Build output directory: dist`)*
