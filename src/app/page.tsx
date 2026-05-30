import Link from "next/link";

export default function Home() {
  const modules = [
    {
      id: 1,
      title: "Pengenalan Next.js",
      description: "Apa itu Next.js, fitur utama, dan perbedaan dengan React biasa.",
      href: "/materi/01-pengenalan",
      badge: "Dasar",
    },
    {
      id: 2,
      title: "Routing & Pages",
      description: "App Router, file-based routing, layout, dan nested routes.",
      href: "/materi/02-routing",
      badge: "Dasar",
    },
    {
      id: 3,
      title: "Server vs Client Component",
      description: "Perbedaan Server Component dan Client Component, kapan menggunakannya.",
      href: "/materi/03-server-client",
      badge: "Menengah",
    },
    {
      id: 4,
      title: "Fetching Data",
      description: "Cara fetch data di Server Component, loading state, dan error handling.",
      href: "/materi/04-fetching-data",
      badge: "Menengah",
    },
    {
      id: 5,
      title: "API Routes",
      description: "Membuat REST API menggunakan Next.js Route Handlers.",
      href: "/materi/05-api-routes",
      badge: "Menengah",
    },
    {
      id: 6,
      title: "Deploy ke Vercel",
      description: "Cara deploy project Next.js ke Vercel dengan mudah.",
      href: "/materi/06-deploy",
      badge: "Lanjutan",
    },
  ];

  const badgeColor: Record<string, string> = {
    Dasar: "bg-green-100 text-green-700",
    Menengah: "bg-yellow-100 text-yellow-700",
    Lanjutan: "bg-red-100 text-red-700",
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Learn Next.js</h1>
            <p className="text-sm text-gray-500">by Preplexity AI</p>
          </div>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-600 hover:underline"
          >
            Dokumentasi Resmi →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Belajar Next.js dari Nol</h2>
          <p className="text-lg text-blue-100 max-w-2xl">
            Kuasai framework React terpopuler untuk membangun aplikasi web modern,
            mulai dari routing hingga deployment.
          </p>
        </div>
      </section>

      {/* Modules */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Daftar Materi</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {modules.map((mod) => (
            <Link
              key={mod.id}
              href={mod.href}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-medium text-gray-400">Modul {mod.id}</span>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeColor[mod.badge]}`}>
                  {mod.badge}
                </span>
              </div>
              <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                {mod.title}
              </h4>
              <p className="text-gray-500 text-sm">{mod.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-sm py-8 border-t border-gray-200">
        © 2026 Preplexity AI · Learn Next.js
      </footer>
    </main>
  );
}
