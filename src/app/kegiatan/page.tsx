// Mengimpor komponen dan pustaka yang diperlukan
import Section from '@/components/Section'; // Komponen layout untuk bagian dengan judul
import ActivityCard from '@/components/Cards/ActivityCard'; // Komponen UI untuk menampilkan satu item kegiatan
import { prisma } from '@/lib/db'; // Klien Prisma untuk interaksi dengan database

/**
 * Ini adalah Komponen Server Asinkron Next.js, yang berarti dapat mengambil data
 * langsung dari database di sisi server sebelum dirender ke klien.
 */
export default async function ActivitiesPage() {
  // Mengambil  kegiatan terbaru dari database
  const activities = await prisma.activity.findMany({
    orderBy: { date: 'desc' }, // Mengurutkan dari tanggal terbaru ke tanggal terlama
    take: 12, // Mengambil maksimal 12 data kegiatan
  });

  // Render halaman dengan data yang telah diambil
  return (
    <Section title='Kegiatan Terbaru'>
      <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {/* Melakukan mapping (perulangan) untuk setiap item kegiatan yang ditemukan */}
        {activities.map((a) => (
          // Menggunakan komponen ActivityCard untuk menampilkan setiap kegiatan
          <ActivityCard
            key={a.id} // Kunci unik untuk setiap elemen dalam list
            title={a.title}
            date={a.date.toISOString()} // Mengubah format tanggal ke string ISO 8601
            description={a.description}
            imageUrl={a.imageUrl}
          />
        ))}

        {/* Menampilkan pesan jika tidak ada kegiatan yang ditemukan */}
        {activities.length === 0 && (
          <p className='text-sm text-slate-600'>Belum ada kegiatan.</p>
        )}
      </div>
    </Section>
  );
}
