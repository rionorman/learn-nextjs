import MateriLayout from "@/components/MateriLayout";

export default function Routing() {
  return (
    <MateriLayout
      title="Modul 2: Routing & Pages"
      badge="Dasar"
      prevHref="/materi/01-pengenalan"
      prevLabel="Pengenalan Next.js"
      nextHref="/materi/03-server-client"
      nextLabel="Server vs Client Component"
    >
      <h2>App Router</h2>
      <p>
        Sejak Next.js 13, diperkenalkan <strong>App Router</strong> yang menggunakan
        folder <code>app/</code> sebagai basis routing. Setiap folder di dalam <code>app/</code>
        merepresentasikan sebuah route URL.
      </p>

      <h2>File-based Routing</h2>
      <p>Struktur folder = struktur URL:</p>
      <pre><code>{`src/app/
├── page.tsx          → /
├── about/
│   └── page.tsx      → /about
├── blog/
│   ├── page.tsx      → /blog
│   └── [slug]/
│       └── page.tsx  → /blog/:slug   (dynamic route)
└── dashboard/
    ├── layout.tsx    → layout untuk /dashboard/*
    └── page.tsx      → /dashboard`}</code></pre>

      <h2>Dynamic Routes</h2>
      <p>Gunakan kurung kotak <code>[param]</code> untuk dynamic segment:</p>
      <pre><code>{`// src/app/blog/[slug]/page.tsx
export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>;
}`}</code></pre>

      <h2>Layout</h2>
      <p>
        File <code>layout.tsx</code> membungkus semua halaman di folder yang sama.
        Berguna untuk navbar, sidebar, dan elemen yang selalu tampil.
      </p>
      <pre><code>{`// src/app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}`}</code></pre>

      <h2>Navigasi dengan Link</h2>
      <p>Gunakan komponen <code>Link</code> dari Next.js untuk navigasi client-side yang cepat:</p>
      <pre><code>{`import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Beranda</Link>
      <Link href="/about">Tentang</Link>
      <Link href="/blog">Blog</Link>
    </nav>
  );
}`}</code></pre>
    </MateriLayout>
  );
}
