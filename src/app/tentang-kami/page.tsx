// Mengimpor komponen 'Section' dari folder komponen .untuk membuat bagian halaman yang memiliki judul.

import Section from '@/components/Section';

export default function AboutPage() {
  // Bagian ini adalah kode JSX yang akan digambar (rendered) menjadi HTML.
  return (
    <>
      {/* Menggunakan komponen 'Section' dan memberinya properti 'title' */}
      <Section title='Visi & Misi'>
        {/* Membuat layout grid yang akan memiliki 2 kolom di layar desktop (md) */}
        <div className='grid md:grid-cols-2 gap-8'>
          {/* Kolom pertama untuk teks Visi & Misi */}
          <div>
            {/* Judul kecil untuk Visi */}
            <h3 className='font-semibold'>Visi</h3>
            <p className='text-sm mt-2'>
              Terwujudnya Sekolah yang nyaman dan Terdepan dalam Mencerdaskan
              Umat dan Mencetak Generasi Rabbani yang berpegang teguh kepada Al
              Qur’an dan Sunah .
            </p>
            {/* Judul kecil untuk Misi */}
            <h3 className='font-semibold mt-6'>Misi</h3>
            {/* Daftar (list) Misi dalam bentuk poin-poin */}
            <ul className='list-disc pl-5 text-sm mt-2 space-y-2'>
              <li>
                Mewujudkan pendidikan yang berlandaskan Al Qur’an dan Sunah.
              </li>
              <li>
                Mewujudkan tenaga Pendidik dan kependidikan yang berakhlakul
                karimah, profesional, dan berintegritas
              </li>
              <li>
                Menumbuhkan potensi peserta didik dan budaya akhlakul karimah di
                lingkungan sekolah
              </li>
            </ul>
          </div>

          {/* Kolom kedua untuk video profil */}
          <div>
            {/* Ini adalah wadah untuk video, diatur agar rasio aspeknya 16:9 */}
            <div className='aspect-video rounded-lg overflow-hidden border'>
              {/* Elemen <iframe> untuk menempatkan video YouTube di dalam halaman */}
              <iframe
                className='w-full h-full'
                src='https://www.youtube.com/embed/2VP6RAXmeas' // Sumber video dari YouTube
                title='Profil Sekolah' // Judul untuk aksesibilitas
                allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' // Mengizinkan fitur-fitur video
                allowFullScreen // Mengizinkan mode layar penuh
              />
            </div>
            {/* Deskripsi singkat di bawah video */}
            <p className='text-xs text-slate-500 mt-2'>Video profil sekolah.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
