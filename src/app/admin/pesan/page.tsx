import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function AdminPesanPage() {
  if (!isAuthenticated()) {
    redirect('/admin/login');
  }

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className='max-w-3xl mx-auto mt-10 space-y-6'>
      <h1 className='text-2xl font-bold'>Pesan Kontak</h1>
      {messages.length === 0 && (
        <p className='text-slate-600'>Belum ada pesan.</p>
      )}
      {messages.map((msg) => (
        <div key={msg.id} className='border rounded p-4 bg-white shadow-sm'>
          <p>
            <strong>Nama:</strong> {msg.name}
          </p>
          <p>
            <strong>Email:</strong> {msg.email}
          </p>
          <p>
            <strong>Subjek:</strong> {msg.subject}
          </p>
          <p className='mt-2'>
            <strong>Pesan:</strong> {msg.message}
          </p>
          <p className='text-xs text-slate-500 mt-2'>
            Dikirim pada: {new Date(msg.createdAt).toLocaleString('id-ID')}
          </p>
        </div>
      ))}
    </div>
  );
}
