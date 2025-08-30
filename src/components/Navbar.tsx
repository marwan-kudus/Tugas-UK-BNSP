// 'use client' adalah arahan khusus Next.js untuk menandai komponen ini sebagai 'Client Component'.
// Ini memungkinkan penggunaan fitur-fitur seperti state dan event browser (misal: onClick).
'use client';

// Mengimpor komponen 'Link' dari Next.js untuk navigasi yang cepat tanpa memuat ulang halaman.
import Link from 'next/link';

// Mengimpor hook 'useState' dari React untuk mengelola state (keadaan) dari komponen.
import { useState } from 'react';

// Mengimpor ikon-ikon dari pustaka Heroicons.
// 'Bars3Icon' adalah ikon menu hamburger dan 'XMarkIcon' adalah ikon silang/tutup.
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

// Mendefinisikan array 'links' yang berisi data untuk setiap tautan navigasi.
// Setiap objek memiliki 'href' (tujuan tautan) dan 'label' (teks yang ditampilkan).
const links = [
  { href: '/', label: 'Beranda' },
  { href: '/tentang-kami', label: 'Tentang Kami' },
  { href: '/kegiatan', label: 'Kegiatan' },
  { href: '/berita', label: 'Berita' },
  { href: '/kontak', label: 'Kontak' },
];

/**
 * Ini adalah Komponen Navbar utama.
 * Komponen ini menangani logika dan tampilan bilah navigasi.
 */
export default function Navbar() {
  // Menggunakan 'useState' untuk membuat state 'open' yang melacak apakah menu seluler terbuka atau tertutup.
  // Nilai awalnya 'false' (tertutup).
  const [open, setOpen] = useState(false);

  // Bagian ini adalah kode JSX (tampilan UI) dari komponen.
  return (
    // <header> adalah elemen HTML semantik untuk bagian pengantar atau navigasi.
    // Kelas CSS seperti 'sticky top-0 z-50' membuat navbar selalu di atas saat digulir.
    <header className='border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50'>
      {/* Wadah utama untuk konten navbar.
          'mx-auto max-w-6xl': Membuat wadah terpusat dengan lebar maksimal.
          'flex items-center justify-between': Mengatur tata letak agar logo dan menu terpisah di kiri dan kanan. */}
      <div className='mx-auto max-w-6xl px-4 py-3 flex items-center justify-between'>
        {/* Tautan untuk logo atau nama situs yang mengarah ke halaman beranda. */}
        <Link href='/' className='font-semibold text-lg'>
          {/* Menampilkan nama situs dari variabel lingkungan, atau 'Sekolah' jika tidak ada. */}
          {process.env.NEXT_PUBLIC_SITE_NAME ?? 'Sekolah'}
        </Link>
        {/* Menu navigasi untuk layar desktop. 'hidden md:flex' menyembunyikannya di layar kecil. */}
        <nav className='hidden md:flex gap-6'>
          {/* Menggunakan 'map' untuk mengulang array 'links' dan membuat tautan untuk setiap item. */}
          {links.map((l) => (
            <Link key={l.href} href={l.href} className='hover:text-blue-600'>
              {l.label}
            </Link>
          ))}
        </nav>
        {/* Tombol untuk menu seluler. 'md:hidden' menyembunyikannya di layar desktop. */}
        <button
          aria-label='Menu' // Penting untuk aksesibilitas, menjelaskan fungsi tombol.
          onClick={() => setOpen((v) => !v)} // Mengubah status 'open' menjadi kebalikannya.
          className='md:hidden p-2 rounded hover:bg-slate-100'
        >
          {/* Ekspresi kondisional. Jika 'open' true, tampilkan ikon silang. Jika false, tampilkan ikon hamburger. */}
          {open ? (
            <XMarkIcon className='w-6 h-6' />
          ) : (
            <Bars3Icon className='w-6 h-6' />
          )}
        </button>
      </div>
      {/* Menu seluler yang tersembunyi. Hanya tampil jika 'open' bernilai 'true'. */}
      {open && (
        <nav className='md:hidden border-t'>
          <ul className='flex flex-col p-2'>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)} // Menutup menu saat tautan diklik.
                  className='block px-3 py-2 hover:bg-slate-100 rounded'
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
