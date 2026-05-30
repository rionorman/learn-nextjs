import MateriLayout from "@/components/MateriLayout";

export default function ServerClient() {
  return (
    <MateriLayout
      title="Modul 3: Server vs Client Component"
      badge="Menengah"
      prevHref="/materi/02-routing"
      prevLabel="Routing & Pages"
      nextHref="/materi/04-fetching-data"
      nextLabel="Fetching Data"
    >
      <h2>Dua Jenis Komponen</h2>
      <p>
        Di Next.js App Router, ada dua jenis komponen:
      </p>

      <h2>Server Component (Default)</h2>
      <p>
        Semua komponen di <code>app/</code> adalah <strong>Server Component</strong> secara default.
        Dirender di server, tidak ada JavaScript yang dikirim ke browser.
      </p>
      <p>Keunggulan:</p>
      <ul>
        <li>Bisa langsung akses database, file system, environment variables</li>
        <li>Lebih cepat — tidak perlu kirim JS ke client</li>
        <li>SEO friendly</li>
      </ul>
      <pre><code>{`// Server Component (default)
async function ProductList() {
  const products = await db.query("SELECT * FROM products"); // langsung akses DB
  return (
    <ul>
      {products.map(p => <li key={p.id}>{p.name}</li>)}
    </ul>
  );
}`}</code></pre>

      <h2>Client Component</h2>
      <p>
        Tambahkan <code>"use client"</code> di baris pertama file untuk membuat Client Component.
        Diperlukan untuk interaktivitas seperti useState, useEffect, event handler.
      </p>
      <pre><code>{`"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
    </div>
  );
}`}</code></pre>

      <h2>Kapan Pakai Yang Mana?</h2>
      <table>
        <thead>
          <tr><th>Kebutuhan</th><th>Gunakan</th></tr>
        </thead>
        <tbody>
          <tr><td>Fetch data dari database/API</td><td>Server Component</td></tr>
          <tr><td>useState / useEffect</td><td>Client Component</td></tr>
          <tr><td>Event handler (onClick, onChange)</td><td>Client Component</td></tr>
          <tr><td>Akses environment variable rahasia</td><td>Server Component</td></tr>
          <tr><td>Animasi, interaksi UI</td><td>Client Component</td></tr>
        </tbody>
      </table>
    </MateriLayout>
  );
}
