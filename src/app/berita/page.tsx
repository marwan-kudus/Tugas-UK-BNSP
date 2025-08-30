// Mengimpor komponen dan pustaka yang dibutuhkan
import Section from '@/components/Section'; // Komponen layout untuk bagian dengan judul
import NewsCard from '@/components/Cards/NewsCard'; // Komponen UI untuk menampilkan satu item berita
import { prisma } from '@/lib/db'; // Klien Prisma untuk interaksi dengan database
import { Suspense } from 'react'; // Fitur React untuk menampilkan fallback UI saat data dimuat

/**
 * Komponen Server Asinkron untuk mengambil dan menampilkan daftar berita.
 * Ini adalah Server Component Next.js, yang berarti kode ini berjalan di sisi server
 * dan dapat langsung mengakses database.
 */
async function NewsListServer() {
  // Mengambil berita terbaru yang sudah diterbitkan dari database
  const news = await prisma.news.findMany({
    where: { published: true }, // Hanya ambil berita yang statusnya 'published'
    orderBy: { createdAt: 'desc' }, // Urutkan dari yang terbaru ke yang terlama
    take: 12, // Ambil maksimal 12 berita
  });

  // Tampilkan pesan jika tidak ada berita yang ditemukan
  if (news.length === 0) {
    return <p className='text-sm text-slate-600'>Belum ada berita.</p>;
  }

  // Render daftar berita dalam layout grid
  return (
    <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-6'>
      {news.map((n) => (
        // Gunakan komponen NewsCard untuk setiap item berita
        <NewsCard
          key={n.id} // Kunci unik untuk setiap elemen dalam list
          id={n.id} // Mengirimkan ID berita
          title={n.title}
          excerpt={n.excerpt}
          imageUrl={n.imageUrl}
        />
      ))}
    </div>
  );
}

export default function NewsPage() {
  return (
    <Section title='Berita Sekolah'>
      {/* Menggunakan Suspense untuk menampilkan UI fallback ('Memuat...')
          selama NewsListServer mengambil data dari database */}
      <Suspense fallback={<p>Memuat...</p>}>
        {/* Memanggil Server Component. Data akan diambil di server sebelum
            komponen ini dirender, sehingga tidak ada 'fetch' di sisi klien. */}
        <NewsListServer />
      </Suspense>
    </Section>
  );
}
