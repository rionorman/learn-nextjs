import MateriLayout from "@/components/MateriLayout";

export default function Pengenalan() {
  return (
    <MateriLayout
      title="Modul 1: Pengenalan Next.js"
      badge="Dasar"
      nextHref="/materi/02-routing"
      nextLabel="Routing & Pages"
    >
      <h2>Apa itu Next.js?</h2>
      <p>
        Next.js adalah framework berbasis React yang dikembangkan oleh Vercel.
        Next.js menambahkan fitur-fitur penting di atas React seperti:
      </p>
      <ul>
        <li><strong>Server-Side Rendering (SSR)</strong> — halaman di-render di server</li>
        <li><strong>Static Site Generation (SSG)</strong> — halaman dibuat saat build time</li>
        <li><strong>File-based Routing</strong> — routing otomatis berdasarkan struktur folder</li>
        <li><strong>API Routes</strong> — bisa membuat backend API dalam satu project</li>
        <li><strong>Image Optimization</strong> — optimasi gambar otomatis</li>
        <li><strong>TypeScript ready</strong> — dukungan TypeScript bawaan</li>
      </ul>

      <h2>Perbedaan React vs Next.js</h2>
      <table>
        <thead>
          <tr>
            <th>React</th>
            <th>Next.js</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Library UI saja</td>
            <td>Full framework (routing, SSR, API)</td>
          </tr>
          <tr>
            <td>Routing manual (react-router)</td>
            <td>File-based routing otomatis</td>
          </tr>
          <tr>
            <td>Client-side rendering by default</td>
            <td>SSR & SSG by default</td>
          </tr>
          <tr>
            <td>Perlu setup webpack sendiri</td>
            <td>Sudah dikonfigurasi otomatis</td>
          </tr>
        </tbody>
      </table>

      <h2>Cara Membuat Project Next.js</h2>
      <p>Jalankan perintah berikut di terminal:</p>
      <pre><code>{`npx create-next-app@latest nama-project
cd nama-project
npm run dev`}</code></pre>
      <p>
        Buka browser di <strong>http://localhost:3000</strong> untuk melihat hasilnya.
      </p>

      <h2>Struktur Folder</h2>
      <pre><code>{`nama-project/
├── src/
│   ├── app/          # App Router (routing utama)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/   # Komponen reusable
│   └── styles/       # CSS global
├── public/           # File statis (gambar, ikon)
├── next.config.mjs   # Konfigurasi Next.js
└── package.json`}</code></pre>
    </MateriLayout>
  );
}
