import Image from 'next/image'; // Mengimpor komponen 'Image' dari Next.js untuk mengoptimalkan gambar.

// Mengimpor komponen 'Section' dari folder komponen kita.
// Komponen ini digunakan untuk membuat bagian halaman yang memiliki judul.
import Section from '@/components/Section';

// 'export default' berarti ini adalah komponen utama yang akan dirender untuk halaman beranda.

export default function HomePage() {
  return (
    // < > dan < / > adalah 'Fragment' yang berfungsi sebagai wadah untuk
    // mengembalikan beberapa elemen di tingkat teratas.
    <>
      <section className='relative'>
        {/* Wadah untuk gambar hero. */}
        <div className='relative w-full h-[50vh] md:h-[70vh]'>
          <Image
            src='/Gedung-Sekolah-3.jpg'
            alt='Halaman utama sekolah'
            fill
            priority
            sizes='100vw'
            className='object-cover'
          />
        </div>

        <div className='absolute inset-0 bg-black/40' />

        <div className='absolute inset-0 flex items-center justify-center'>
          <div className='text-center text-white px-4'>
            {/* Judul utama halaman */}
            <h1 className='text-3xl md:text-5xl font-bold leading-snug'>
              Melahirkan Generasi Qur’ani — <br className='hidden md:block' />
              Excellent with Integral Character
            </h1>
            {/* Paragraf deskripsi di bawah judul */}
            <p className='mt-4 text-sm md:text-base max-w-2xl mx-auto'>
              Selamat datang di {process.env.NEXT_PUBLIC_SITE_NAME ?? 'Sekolah'}{' '}
              — tempat belajar, berkarakter, dan bertumbuh.
            </p>
          </div>
        </div>
      </section>

      <Section title='Sekilas Informasi'>
        {/* Membuat layout grid dengan 3 kolom di layar desktop.
          - gap-6: Memberikan jarak antar kolom.
        */}
        <div className='grid md:grid-cols-3 gap-6'>
          {/* Array berisi data untuk setiap kartu informasi. */}
          {[
            {
              title: 'Program Unggulan',
              desc: 'Tahfidz, Sains Terapan, dan Literasi Digital.',
            },
            {
              title: 'Fasilitas',
              desc: 'Masjid, lapangan, perpustakaan, dan laboratorium.',
            },
            {
              title: 'Prestasi',
              desc: 'Olimpiade sains & kejuaraan olahraga tingkat kota.',
            },
          ].map((item) => (
            // Melakukan perulangan (.map) untuk menampilkan setiap item sebagai kartu.
            <div
              key={item.title} // 'key' harus unik untuk setiap elemen dalam perulangan.
              className='rounded-lg border p-4 bg-white hover:shadow-md transition-shadow'
            >
              <h3 className='font-semibold'>{item.title}</h3>
              <p className='text-sm text-slate-700 mt-2'>{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
