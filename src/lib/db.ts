// Baris ini mengimpor (memasukkan) PrismaClient dari library @prisma/client.
// PrismaClient adalah 'mesin' yang kita gunakan untuk berinteraksi dengan database kita.
import { PrismaClient } from '@prisma/client';

// Baris ini membuat variabel global yang bisa diakses di seluruh aplikasi (Next.js).
// Variabel ini akan menyimpan satu instance PrismaClient.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Baris ini adalah inti dari kode. Ia mengekspor (membuat tersedia) satu instance PrismaClient.
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // Baris ini adalah opsi. Jika Anda hapus tanda '//', Prisma akan mencetak semua
  });

// Baris ini adalah 'trik' untuk mengatasi 'hot-reloading' Next.js.
// 'process.env.NODE_ENV' adalah variabel yang menunjukkan mode aplikasi saat ini.

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
