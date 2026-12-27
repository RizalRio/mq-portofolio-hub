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
];
