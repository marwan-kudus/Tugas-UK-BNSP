import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.news.createMany({
    data: [
      {
        title: 'Pembukaan Tahun Ajaran',
        excerpt: 'Upacara pembukaan...',
        content: 'Konten lengkap...',
        imageUrl: null,
      },
      {
        title: 'Juara Lomba Sains',
        excerpt: 'Prestasi membanggakan...',
        content: 'Konten lengkap...',
        imageUrl: null,
      },
    ],
  });

  await prisma.activity.createMany({
    data: [
      {
        title: 'Ekstrakurikuler Basket',
        date: new Date(),
        description: 'Latihan rutin tiap Jumat.',
        imageUrl: null,
      },
      {
        title: 'Kajian Pekanan',
        date: new Date(),
        description: 'Kajian akhlak siswa.',
        imageUrl: null,
      },
    ],
  });

  await prisma.activity.create({
    data: {
      title: 'Latihan Memanah',
      date: new Date('2025-08-30T08:00:00+07:00'),
      description:
        'Kegiatan ekstrakurikuler memanah untuk siswa kelas 4–6. Dilaksanakan setiap Sabtu pagi di lapangan belakang sekolah. Melatih fokus, ketenangan, dan koordinasi motorik.',
      imageUrl: '/images/memanah.jpg',
    },
  });

  console.log('✅ Data berhasil ditambahkan');
}

main()
  .catch((e) => {
    console.error(e);
    // Tambahkan throw e agar kesalahan tetap diteruskan
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
