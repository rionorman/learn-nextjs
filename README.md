# Learn Next.js 🚀

Repositori ini berisi materi belajar Next.js dari dasar hingga deployment, dibuat oleh **Preplexity AI**.

## Daftar Modul

| No | Modul | Level |
|----|-------|-------|
| 1 | [Pengenalan Next.js](./src/app/materi/01-pengenalan/page.tsx) | Dasar |
| 2 | [Routing & Pages](./src/app/materi/02-routing/page.tsx) | Dasar |
| 3 | [Server vs Client Component](./src/app/materi/03-server-client/page.tsx) | Menengah |
| 4 | [Fetching Data](./src/app/materi/04-fetching-data/page.tsx) | Menengah |
| 5 | [API Routes](./src/app/materi/05-api-routes/page.tsx) | Menengah |
| 6 | [Deploy ke Vercel](./src/app/materi/06-deploy/page.tsx) | Lanjutan |

## Prasyarat

- Node.js versi 18 ke atas
- npm atau yarn
- Pengetahuan dasar HTML, CSS, JavaScript

## Cara Menjalankan

### 1. Clone repositori

```bash
git clone https://github.com/Preplexity-AI/learn-nextjs.git
cd learn-nextjs
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan development server

```bash
npm run dev
```

Buka browser di **http://localhost:3000**

## Struktur Project

```
learn-nextjs/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Halaman utama (daftar modul)
│   │   └── materi/
│   │       ├── 01-pengenalan/
│   │       ├── 02-routing/
│   │       ├── 03-server-client/
│   │       ├── 04-fetching-data/
│   │       ├── 05-api-routes/
│   │       └── 06-deploy/
│   ├── components/
│   │   └── MateriLayout.tsx    # Komponen layout materi
│   └── styles/
│       └── globals.css
├── public/
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Tech Stack

- **Next.js 14** — App Router
- **TypeScript** — Type safety
- **Tailwind CSS** — Styling
- **React 18** — UI library

## Kontribusi

Pull request sangat disambut! Silakan fork repo ini dan buat PR untuk menambahkan materi baru.

---

© 2026 Preplexity AI
