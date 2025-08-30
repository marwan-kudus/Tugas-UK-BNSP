// Mengimpor file CSS global. Ini akan berlaku untuk seluruh aplikasi.
import './globals.css';

// Mengimpor tipe 'Metadata' dari Next.js untuk memberikan tipe yang benar
// pada objek metadata.
import type { Metadata } from 'next';

// Mengimpor komponen-komponen layout seperti Navbar dan Footer.
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

//Mendefinisikan metadata (informasi SEO) untuk seluruh situs web.

export const metadata: Metadata = {
  // 'title' adalah judul yang akan muncul di tab browser.
  // Jika NEXT_PUBLIC_SITE_NAME tidak ada di file .env, maka akan menggunakan 'Sekolah'.
  title: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Sekolah',
  // 'description' adalah deskripsi singkat situs web untuk mesin pencari.
  description: 'Website resmi sekolah',
};

/**
 * Ini adalah 'RootLayout' atau tata letak dasar untuk seluruh aplikasi Next.js.
 * Semua halaman akan dibungkus (wrapped) oleh komponen ini.
 *
 * @param {object} props Properti yang diteruskan ke komponen.
 * @param {React.ReactNode} props.children Konten halaman yang sedang dilihat.
 *
 * @returns {JSX.Element} Elemen HTML yang mewakili tata letak dasar.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Mengatur bahasa HTML ke 'id' (Indonesia)
    <html lang='id'>
      {/* Mengatur body dengan gaya flexbox. min-h-screen memastikan
          body setidaknya setinggi layar penuh. */}
      <body className='min-h-screen flex flex-col text-slate-800'>
        {/* Menampilkan Navbar di bagian atas setiap halaman */}
        <Navbar />
        {/* Bagian 'main' yang akan berisi konten halaman spesifik.
            'flex-1' memastikan bagian ini mengisi ruang kosong yang tersedia
            di antara Navbar dan Footer, sehingga Footer selalu berada di bawah. */}
        <main className='flex-1'>{children}</main>
        {/* Menampilkan Footer di bagian bawah setiap halaman */}
        <Footer />
      </body>
    </html>
  );
}
