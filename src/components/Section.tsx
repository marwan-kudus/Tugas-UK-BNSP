/**
 * Tujuan file ini :
 * 1. Untuk membuat komponen tata letak (layout component) yang dapat digunakan kembali.
 * 2. Menggunakan <Section> untuk membungkus konten.
 */
// Ini adalah komponen React untuk membuat sebuah bagian (section) di halaman web.
export default function Section({
  title, // Menerima judul bagian sebagai properti.
  children, // Menerima konten yang akan ditampilkan di dalam bagian.
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    // Wadah utama untuk bagian ini.
    // 'mx-auto' dan 'max-w-6xl' untuk menempatkannya di tengah dengan lebar terbatas.
    // 'px-4 py-10' untuk padding.
    <section className='mx-auto max-w-6xl px-4 py-10'>
      <h2 className='text-2xl font-semibold mb-6'>{title}</h2>

      {children}
    </section>
  );
}
