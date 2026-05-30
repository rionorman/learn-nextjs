import MateriLayout from "@/components/MateriLayout";

export default function Deploy() {
  return (
    <MateriLayout
      title="Modul 6: Deploy ke Vercel"
      badge="Lanjutan"
      prevHref="/materi/05-api-routes"
      prevLabel="API Routes"
    >
      <h2>Mengapa Vercel?</h2>
      <p>
        Vercel adalah platform yang dibuat oleh tim Next.js sendiri. Deploy ke Vercel
        sangat mudah dan mendukung semua fitur Next.js secara native (SSR, ISR, Edge Functions).
      </p>

      <h2>Langkah Deploy</h2>

      <h3>1. Push ke GitHub</h3>
      <pre><code>{`git add .
git commit -m "first commit"
git push origin main`}</code></pre>

      <h3>2. Buat Akun Vercel</h3>
      <p>
        Daftar di <strong>vercel.com</strong> menggunakan akun GitHub Anda.
      </p>

      <h3>3. Import Project</h3>
      <ul>
        <li>Klik <strong>Add New → Project</strong></li>
        <li>Pilih repo <code>learn-nextjs</code> dari GitHub</li>
        <li>Klik <strong>Deploy</strong></li>
      </ul>
      <p>Vercel otomatis mendeteksi ini adalah project Next.js.</p>

      <h3>4. Selesai!</h3>
      <p>
        Project Anda akan live di URL seperti: <code>https://nama-project.vercel.app</code>
      </p>

      <h2>Environment Variables</h2>
      <p>
        Untuk menyimpan API key atau konfigurasi rahasia, buat file <code>.env.local</code>:
      </p>
      <pre><code>{`DATABASE_URL=postgresql://user:password@localhost:5432/mydb
NEXT_PUBLIC_API_URL=https://api.example.com`}</code></pre>
      <p>
        Di Vercel, tambahkan env vars di <strong>Project Settings → Environment Variables</strong>.
      </p>

      <h2>Deploy Otomatis</h2>
      <p>
        Setiap kali Anda push ke branch <code>main</code>, Vercel akan otomatis
        rebuild dan deploy ulang project Anda.
      </p>
    </MateriLayout>
  );
}
