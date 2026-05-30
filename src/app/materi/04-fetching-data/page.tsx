import MateriLayout from "@/components/MateriLayout";

export default function FetchingData() {
  return (
    <MateriLayout
      title="Modul 4: Fetching Data"
      badge="Menengah"
      prevHref="/materi/03-server-client"
      prevLabel="Server vs Client Component"
      nextHref="/materi/05-api-routes"
      nextLabel="API Routes"
    >
      <h2>Fetch di Server Component</h2>
      <p>
        Cara paling direkomendasikan — fetch langsung di Server Component tanpa useEffect:
      </p>
      <pre><code>{`// src/app/users/page.tsx
async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Gagal fetch data");
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();
  return (
    <ul>
      {users.map((user: any) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`}</code></pre>

      <h2>Loading State</h2>
      <p>
        Buat file <code>loading.tsx</code> di folder yang sama — otomatis tampil saat data loading:
      </p>
      <pre><code>{`// src/app/users/loading.tsx
export default function Loading() {
  return <p>Memuat data...</p>;
}`}</code></pre>

      <h2>Error Handling</h2>
      <p>
        Buat file <code>error.tsx</code> untuk menangani error:
      </p>
      <pre><code>{`// src/app/users/error.tsx
"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div>
      <p>Terjadi kesalahan: {error.message}</p>
      <button onClick={reset}>Coba Lagi</button>
    </div>
  );
}`}</code></pre>

      <h2>Caching & Revalidasi</h2>
      <pre><code>{`// Tidak di-cache (selalu fresh)
fetch(url, { cache: "no-store" });

// Revalidasi setiap 60 detik
fetch(url, { next: { revalidate: 60 } });

// Cache permanen (default)
fetch(url);`}</code></pre>
    </MateriLayout>
  );
}
