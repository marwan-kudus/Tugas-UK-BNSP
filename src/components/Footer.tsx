// Mengekspor komponen 'Footer' agar bisa dipakai di halaman lain.
export default function Footer() {
  // Komponen ini menampilkan bagian bawah (kaki) dari halaman.
  return (
    // Ini adalah wadah utama, diatur agar berada di tengah dan memiliki padding.
    <footer className='border-t'>
      <div className='mx-auto max-w-6xl px-4 py-6 text-sm text-slate-600 flex flex-col md:flex-row gap-2 md:items-center md:justify-between'>
        <p>
          {/* Menampilkan tahun saat ini secara otomatis. */}©{' '}
          {new Date().getFullYear()}{' '}
          {/* Menampilkan nama situs dari pengaturan atau 'Sekolah' jika tidak ada. */}
          {process.env.NEXT_PUBLIC_SITE_NAME ?? 'Sekolah'}
        </p>
        <p>Dibangun dengan Next.js, TypeScript, dan Neon.</p>
      </div>
    </footer>
  );
}
