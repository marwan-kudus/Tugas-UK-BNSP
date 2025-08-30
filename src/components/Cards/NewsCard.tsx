// Mengimpor komponen 'Link' dari Next.js. Komponen ini digunakan untuk navigasi antar halaman
import Link from 'next/link';
// Mengimpor komponen 'Image' dari Next.js. Komponen ini mengoptimalkan gambar
import Image from 'next/image';

// Mendefinisikan tipe data untuk properti (props) yang akan diterima komponen ini.
type Props = {
  // Properti 'id' harus berupa teks (string). Digunakan untuk membuat URL unik.
  id: string;
  // Properti 'title' harus berupa teks (string). Ini adalah judul berita.
  title: string;
  // Properti 'excerpt' harus berupa teks (string). Ini adalah ringkasan berita.
  excerpt: string;
  // Properti 'imageUrl' bersifat opsional (ditandai dengan '?')
  // dan bisa bernilai teks atau 'null'. Ini adalah URL gambar berita.
  imageUrl?: string | null;
};

// Komponen ini menerima properti 'id', 'title', 'excerpt', dan 'imageUrl' yang sudah kita definisikan.
export default function NewsCard({ id, title, excerpt, imageUrl }: Props) {
  // Bagian ini adalah kode JSX (campuran HTML dan JavaScript) yang akan digambar (dirender).
  return (
    // <article> adalah elemen HTML semantik yang cocok untuk konten mandiri.
    <article className='rounded-lg border bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
      {/* Ini adalah kondisi untuk menampilkan gambar.
          Kode di dalam kurung hanya akan dijalankan jika 'imageUrl' ada. */}
      {imageUrl && (
        // Wadah gambar. 'relative' agar gambar bisa mengisi seluruh wadah.
        <div className='relative w-full h-40'>
          {/* Menggunakan komponen Image dari Next.js. */}
          <Image
            src={imageUrl} // Sumber gambar dari properti 'imageUrl'.
            alt={`Gambar berita: ${title}`} // Deskripsi gambar untuk aksesibilitas.
            fill // Mengisi seluruh ruang wadah, tanpa mengubah rasio.
            sizes='(max-width: 768px) 100vw, 33vw' // Memberi petunjuk ukuran gambar yang akan dimuat.
            className='object-cover' // Memastikan gambar menutupi wadah dengan rapi.
          />
        </div>
      )}

      {/* Wadah untuk teks konten kartu. */}
      <div className='p-4 flex flex-col h-full'>
        {/* Judul berita. 'line-clamp-2' membatasi teks maksimal 2 baris. */}
        <h3 className='font-semibold line-clamp-2'>{title}</h3>
        {/* Ringkasan berita. 'line-clamp-3' membatasi teks maksimal 3 baris. */}
        <p className='mt-2 text-sm text-slate-700 line-clamp-3'>{excerpt}</p>

        {/* Komponen Link dari Next.js untuk membuat tautan. */}
        <Link
          href={`/berita/${id}`} // Mengarahkan ke halaman detail berita dengan ID unik.
          className='text-blue-600 text-sm mt-3 inline-block hover:underline'
        >
          Baca selengkapnya →
        </Link>
      </div>
    </article>
  );
}
