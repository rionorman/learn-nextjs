import MateriLayout from "@/components/MateriLayout";

export default function ApiRoutes() {
  return (
    <MateriLayout
      title="Modul 5: API Routes"
      badge="Menengah"
      prevHref="/materi/04-fetching-data"
      prevLabel="Fetching Data"
      nextHref="/materi/06-deploy"
      nextLabel="Deploy ke Vercel"
    >
      <h2>Apa itu Route Handlers?</h2>
      <p>
        Next.js memungkinkan kita membuat API endpoint langsung dalam project, menggunakan
        file <code>route.ts</code> di dalam folder <code>app/api/</code>.
      </p>

      <h2>Membuat API Sederhana</h2>
      <pre><code>{`// src/app/api/hello/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello dari Next.js API!" });
}`}</code></pre>
      <p>Akses di: <code>GET /api/hello</code></p>

      <h2>CRUD dengan Route Handlers</h2>
      <pre><code>{`// src/app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server";

// GET semua produk
export async function GET() {
  const products = [
    { id: 1, name: "Laptop", price: 10000000 },
    { id: 2, name: "Mouse", price: 150000 },
  ];
  return NextResponse.json(products);
}

// POST buat produk baru
export async function POST(request: NextRequest) {
  const body = await request.json();
  // Simpan ke database...
  return NextResponse.json({ success: true, data: body }, { status: 201 });
}`}</code></pre>

      <h2>Dynamic API Route</h2>
      <pre><code>{`// src/app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  // Cari produk berdasarkan id
  return NextResponse.json({ id, name: "Produk " + id });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({ message: "Produk " + params.id + " dihapus" });
}`}</code></pre>
    </MateriLayout>
  );
}
