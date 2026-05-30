import Link from "next/link";

interface MateriLayoutProps {
  title: string;
  badge: string;
  children: React.ReactNode;
  prevHref?: string;
  nextHref?: string;
  prevLabel?: string;
  nextLabel?: string;
}

export default function MateriLayout({
  title,
  badge,
  children,
  prevHref,
  nextHref,
  prevLabel,
  nextLabel,
}: MateriLayoutProps) {
  const badgeColor: Record<string, string> = {
    Dasar: "bg-green-100 text-green-700",
    Menengah: "bg-yellow-100 text-yellow-700",
    Lanjutan: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <Link href="/" className="text-blue-600 hover:underline text-sm">
            ← Kembali ke Beranda
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${badgeColor[badge] ?? "bg-gray-100 text-gray-600"}`}>
            {badge}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>
        <div className="prose prose-blue max-w-none">{children}</div>

        {/* Navigation */}
        <div className="flex justify-between mt-12 pt-6 border-t border-gray-200">
          {prevHref ? (
            <Link href={prevHref} className="text-sm text-blue-600 hover:underline">
              ← {prevLabel}
            </Link>
          ) : <span />}
          {nextHref ? (
            <Link href={nextHref} className="text-sm text-blue-600 hover:underline">
              {nextLabel} →
            </Link>
          ) : <span />}
        </div>
      </main>
    </div>
  );
}
