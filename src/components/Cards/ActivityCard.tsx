// Mengimpor komponen 'Image' dari Next.js.

import Image from 'next/image';

// Mendefinisikan tipe data untuk properti (props) yang akan diterima komponen ini.
// 'Props' adalah singkatan dari 'Properties', yaitu data yang dikirimkan ke komponen.
type Props = {
  title: string; // Properti 'title' harus berupa teks (string).
  date: string | Date; // Properti 'date' bisa berupa teks (string) atau objek tanggal (Date).
  description: string; // Properti 'description' harus berupa teks (string).
  imageUrl?: string | null; // Properti 'imageUrl' bersifat opsional (ditandai dengan '?') dan bisa bernilai teks atau 'null'.
};

// Mendefinisikan komponen 'ActivityCard'.
// Komponen ini menerima properti 'title', 'date', 'description', dan 'imageUrl'.
export default function ActivityCard({
  title,
  date,
  description,
  imageUrl,
}: Props) {
  // Ini adalah fungsi yang langsung dijalankan untuk memproses tanggal.
  // Tujuannya agar tanggal selalu ditampilkan dalam format yang sama.
  const formattedDate = (() => {
    try {
      // Mengubah tanggal menjadi objek 'Date' jika masih berupa teks.
      const parsedDate = typeof date === 'string' ? new Date(date) : date;

      // Memeriksa apakah tanggal yang diubah valid.
      // 'isNaN' akan mengembalikan 'true' jika tanggal tidak valid.
      return isNaN(parsedDate.getTime())
        ? '-' // Jika tidak valid, kembalikan tanda strip (-).
        : parsedDate.toLocaleDateString('id-ID', {
            // Jika valid, format tanggal ke format Indonesia.
            day: '2-digit', // Tampilkan tanggal dua digit (misal: 01, 10).
            month: 'long', // Tampilkan nama bulan lengkap (misal: Januari, Agustus).
            year: 'numeric', // Tampilkan tahun (misal: 2023).
          });
    } catch {
      // Jika terjadi kesalahan lain, kembalikan tanda strip (-).
      return '-';
    }
  })(); // Tanda '()' di akhir untuk langsung menjalankan fungsi ini.

  // Bagian ini adalah kode JSX (campuran HTML dan JavaScript) yang akan digambar.
  return (
    // 'article' adalah elemen HTML yang cocok untuk konten mandiri.
    <article className='rounded-lg border bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow'>
      {/* Ini adalah kondisi untuk menampilkan gambar.
          Kode di dalam kurung hanya akan dijalankan jika 'imageUrl' memiliki nilai. */}
      {imageUrl ? (
        // Wadah gambar. 'relative' agar gambar bisa mengisi seluruh wadah.
        <div className='relative w-full h-40'>
          {/* Menggunakan komponen Image dari Next.js. */}
          <Image
            src={imageUrl} // Sumber gambar dari properti 'imageUrl'.
            alt={title} // Deskripsi gambar (penting untuk aksesibilitas).
            fill // Mengisi seluruh ruang wadah, tanpa mengubah rasio.
            sizes='(max-width: 768px) 100vw, 33vw' // Memberi petunjuk ukuran gambar yang akan dimuat.
            className='object-cover' // Memastikan gambar menutupi wadah tanpa terdistorsi.
          />
        </div>
      ) : null}{' '}
      {/* Jika tidak ada 'imageUrl', tidak ada gambar yang ditampilkan ('null'). */}
      {/* Wadah untuk teks konten kartu. */}
      <div className='p-4'>
        {/* Judul kegiatan. 'line-clamp-2' membatasi teks maksimal 2 baris. */}
        <h3 className='font-semibold text-base line-clamp-2'>{title}</h3>
        {/* Tanggal yang sudah diformat. */}
        <p className='text-xs text-slate-500'>{formattedDate}</p>
        {/* Deskripsi kegiatan. 'line-clamp-3' membatasi teks maksimal 3 baris. */}
        <p className='mt-2 text-sm text-slate-700 line-clamp-3'>
          {description}
        </p>
      </div>
    </article>
  );
}
