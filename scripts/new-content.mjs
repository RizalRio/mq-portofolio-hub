import fs from 'node:fs';
import path from 'node:path';

const VALID_TYPES = new Set(['note', 'adr', 'essay']);
const NOTES_DIR = path.resolve(process.cwd(), 'web/src/content/notes');

function parseArgs(argv) {
  const args = { type: '', title: '', dryRun: false };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--type') {
      args.type = argv[i + 1] ?? '';
      i += 1;
    } else if (token === '--title') {
      args.title = argv[i + 1] ?? '';
      i += 1;
    } else if (token === '--dry-run') {
      args.dryRun = true;
    }
  }
  return args;
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function nextAdrNumber(dir) {
  if (!fs.existsSync(dir)) return 1;
  let max = 0;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;
    const prefixMatch = /^(\d{3})-/.exec(file);
    if (prefixMatch) {
      max = Math.max(max, Number.parseInt(prefixMatch[1], 10));
    }
    const content = fs.readFileSync(path.join(dir, file), 'utf8');
    const idMatch = /adrId:\s*["']?ADR-(\d+)["']?/i.exec(content);
    if (idMatch) {
      max = Math.max(max, Number.parseInt(idMatch[1], 10));
    }
  }
  return max + 1;
}

function buildContent(type, title, date, adrId) {
  const safeTitle = title.replace(/"/g, '\\"');
  const common = [
    '---',
    `title: "${safeTitle}"`,
    `type: "${type}"`,
    `date: ${date}`,
    'summary: "Ringkasan singkat (maksimal 180 karakter)."',
    'tags: []',
    'featured: false',
    'draft: true',
  ];

  if (type === 'adr') {
    common.push(`adrId: "${adrId}"`, 'adrStatus: "Proposed"');
    return `${common.join('\n')}\n---\n\n## Context\n\n\n## Decision\n\n\n## Consequences\n`;
  }

  if (type === 'essay') {
    return `${common.join('\n')}\n---\n\n## Latar Belakang\n\n\n## Pembahasan\n\n\n## Penutup\n`;
  }

  return `${common.join('\n')}\n---\n\n## Masalah\n\n\n## Catatan\n`;
}

const { type, title, dryRun } = parseArgs(process.argv.slice(2));

if (!VALID_TYPES.has(type) || !title.trim()) {
  console.error(
    'Usage: node scripts/new-content.mjs --type <note|adr|essay> --title "Judul" [--dry-run]',
  );
  process.exit(1);
}

const cleanTitle = title.trim();
const slug = slugify(cleanTitle);
if (!slug) {
  console.error('Error: Judul tidak menghasilkan slug yang valid.');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
let filename = `${slug}.md`;
let adrId = '';

if (type === 'adr') {
  const num = String(nextAdrNumber(NOTES_DIR)).padStart(3, '0');
  adrId = `ADR-${num}`;
  filename = `${num}-${slug}.md`;
}

const targetPath = path.join(NOTES_DIR, filename);
const content = buildContent(type, cleanTitle, today, adrId);

if (fs.existsSync(targetPath)) {
  console.error(`Error: File sudah ada: ${targetPath}`);
  process.exit(1);
}

if (dryRun) {
  console.log(`[dry-run] Target: ${path.relative(process.cwd(), targetPath)}`);
  console.log(content);
  process.exit(0);
}

fs.mkdirSync(NOTES_DIR, { recursive: true });
fs.writeFileSync(targetPath, content, 'utf8');
console.log(`Created: ${path.relative(process.cwd(), targetPath)}`);
