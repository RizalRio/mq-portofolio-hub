export interface GithubProject {
  name: string;
  repo: string;
  url: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
}

export const GITHUB_PROJECTS: GithubProject[] = [
  {
    name: 'Dev Quest',
    repo: 'sq-dev-quest',
    url: 'https://github.com/RizalRio/sq-dev-quest',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Aplikasi habit tracker dengan sistem gamifikasi RPG (XP, level, dan streak harian) bergaya retro 2D untuk membantu menjaga konsistensi kebiasaan developer.',
    stack: ['Next.js 15', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS'],
  },
  {
    name: 'Resume Matcher (Local NLP)',
    repo: 'sq-resume-matcher',
    url: 'https://github.com/RizalRio/sq-resume-matcher',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Aplikasi web pencocokan CV dengan Job Description untuk optimasi ATS menggunakan TF-IDF dan Cosine Similarity secara lokal tanpa mengirim data ke cloud eksternal.',
    stack: ['Next.js', 'FastAPI', 'Python', 'scikit-learn', 'Tailwind CSS'],
  },
  {
    name: 'Helpdesk System (Auto-Priority)',
    repo: 'sq-flask-helpdesk',
    url: 'https://github.com/RizalRio/sq-flask-helpdesk',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Sistem helpdesk web dengan manajemen role Admin/User, diskusi tiket, upload screenshot, dan analisis sentimen untuk menentukan prioritas tiket otomatis.',
    stack: ['Python Flask', 'SQLAlchemy', 'PostgreSQL / SQLite', 'TextBlob'],
  },
  {
    name: 'Web Import & Perhitungan Psikotes',
    repo: 'sq-web-import-and-calculate-psikotes',
    url: 'https://github.com/RizalRio/sq-web-import-and-calculate-psikotes',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Aplikasi web untuk impor data responden Excel, perhitungan skor psikotes otomatis, manajemen role, serta ekspor laporan ke Excel dan PDF.',
    stack: ['CodeIgniter 4', 'MySQL', 'PhpSpreadsheet', 'Bootstrap 5'],
  },
  {
    name: 'Knowledge Management System (Slim)',
    repo: 'mq-knowledge-management-system-slim',
    url: 'https://github.com/RizalRio/mq-knowledge-management-system-slim',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Aplikasi web manajemen pengetahuan internal (kategori, artikel, dan REST API CRUD) berbasis routing dan middleware ringan.',
    stack: ['PHP 8', 'Slim Framework 4', 'MySQL / MariaDB'],
  },
  {
    name: 'WebifyLab Portal (Monorepo)',
    repo: 'mq-webifylab-portal',
    url: 'https://github.com/RizalRio/mq-webifylab-portal',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Portal profil perusahaan startup, katalog produk SaaS, case studies, blog teknis, dan CMS terintegrasi dalam arsitektur monorepo.',
    stack: ['Next.js', 'Go (Gin/GORM)', 'PostgreSQL', 'Docker'],
  },
  {
    name: 'WebifyLab Posky',
    repo: 'mq-webifylab-posky',
    url: 'https://github.com/RizalRio/mq-webifylab-posky',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Sistem kasir multi-tenant (barang, jasa, persewaan) dengan worker Python terpisah untuk forecasting Prophet dan AHP supplier scoring.',
    stack: ['Next.js 16', 'Laravel 11', 'PostgreSQL', 'Redis', 'Python'],
  },
  {
    name: 'Task Manager API (Go)',
    repo: 'mq-task-manager-api',
    url: 'https://github.com/RizalRio/mq-task-manager-api',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'REST API backend untuk manajemen tugas harian dengan autentikasi dan operasi CRUD terstruktur menggunakan Golang.',
    stack: ['Go', 'REST API', 'PostgreSQL'],
  },
  {
    name: 'Task Manager Web',
    repo: 'mq-task-manager-web',
    url: 'https://github.com/RizalRio/mq-task-manager-web',
    category: 'Web & Full-Stack',
    year: '2026',
    summary:
      'Antarmuka web modern berbasis Next.js dan Tailwind CSS yang mengonsumsi Task Manager API untuk registrasi, login, dan kelola tugas.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Real-Time Anomaly Detector',
    repo: 'sq-anomaly-detector',
    url: 'https://github.com/RizalRio/sq-anomaly-detector',
    category: 'Data & AI',
    year: '2026',
    summary:
      'Sistem streaming data real-time dan deteksi anomali ringan berkinerja tinggi berbasis Golang dan WebSockets.',
    stack: ['Go', 'WebSockets', 'Streaming Analytics'],
  },
  {
    name: 'DevPulse AI',
    repo: 'sq-devpulse',
    url: 'https://github.com/RizalRio/sq-devpulse',
    category: 'Data & AI',
    year: '2026',
    summary:
      'Analisis aktivitas repositori GitHub API dan generator persona developer berbasis LLM (Gemini) dengan ekspor kartu PNG.',
    stack: ['FastAPI', 'Python', 'Gemini API', 'Next.js'],
  },
  {
    name: 'Sentiment Analyzer (NLP)',
    repo: 'dq-sentiment-analyzer',
    url: 'https://github.com/RizalRio/dq-sentiment-analyzer',
    category: 'Data & AI',
    year: '2026',
    summary:
      'Aplikasi web analisis sentimen teks real-time berbasis Streamlit yang mengintegrasikan model inferensi NLP dari Hugging Face.',
    stack: ['Python', 'Streamlit', 'Hugging Face NLP'],
  },
  {
    name: 'CLI Data Cleaner',
    repo: 'dq-cli-data-cleaner',
    url: 'https://github.com/RizalRio/dq-cli-data-cleaner',
    category: 'Tools & Automation',
    year: '2026',
    summary:
      'Command-line tool ringan untuk membersihkan data tabular (CSV dan Excel) secara otomatis tanpa menulis skrip berulang.',
    stack: ['Python', 'Typer', 'Pandas'],
  },
  {
    name: 'Regex Builder AI',
    repo: 'dq-regex-builder-ai',
    url: 'https://github.com/RizalRio/dq-regex-builder-ai',
    category: 'Tools & Automation',
    year: '2026',
    summary:
      'Alat bantu pembuatan dan pengujian ekspresi reguler berbasis AI untuk mempercepat validasi dan ekstraksi pola teks.',
    stack: ['Python', 'Regex', 'AI Prompting'],
  },
  {
    name: 'SPK Kesiapan Psikologis CPMI',
    repo: 'tg-spk-kesiapan-psikologis-cpmi',
    url: 'https://github.com/RizalRio/tg-spk-kesiapan-psikologis-cpmi',
    category: 'Decision Support / Academic',
    year: '2026',
    summary:
      'SPK web berbasis metode hybrid AHP dan TOPSIS untuk menilai kesiapan psikologis Calon Pekerja Migran Indonesia beserta rekomendasi intervensi.',
    stack: ['Django 6', 'Python', 'PostgreSQL', 'NumPy', 'Pandas'],
  },
  {
    name: 'Skin Disease Expert System (CF)',
    repo: 'tg-skin-disease-es-certainlyfactor',
    url: 'https://github.com/RizalRio/tg-skin-disease-es-certainlyfactor',
    category: 'Decision Support / Academic',
    year: '2026',
    summary:
      'Sistem pakar berbasis web dengan metode Certainty Factor untuk mengenali kemungkinan penyakit kulit berdasarkan gejala.',
    stack: ['CodeIgniter 4', 'PHP', 'MySQL'],
  },
  {
    name: 'Crop Recommendation (ANFIS)',
    repo: 'py-crop-recommendation-anfis',
    url: 'https://github.com/RizalRio/py-crop-recommendation-anfis',
    category: 'Decision Support / Academic',
    year: '2026',
    summary:
      'Implementasi hybrid AI Adaptive Neuro-Fuzzy Inference System (ANFIS) untuk rekomendasi tanaman berdasarkan parameter tanah dan iklim.',
    stack: ['Python', 'ANFIS', 'Fuzzy Logic', 'Neural Network'],
  },
];
