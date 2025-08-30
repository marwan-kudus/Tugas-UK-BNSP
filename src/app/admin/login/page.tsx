'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [error, setError] = useState('');
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch('/api/admin-login', {
      method: 'POST',
      body: fd,
    });

    if (res.ok) {
      router.push('/admin/pesan');
    } else {
      setError('Login gagal. Periksa username dan password.');
    }
  }

  return (
    <div className='max-w-sm mx-auto mt-20'>
      <h1 className='text-xl font-bold mb-4'>Login Admin</h1>
      <form onSubmit={onSubmit} className='space-y-4'>
        <input
          name='username'
          placeholder='Username'
          className='border px-3 py-2 w-full'
        />
        <input
          name='password'
          type='password'
          placeholder='Password'
          className='border px-3 py-2 w-full'
        />
        <button
          type='submit'
          className='bg-blue-600 text-white px-4 py-2 rounded'
        >
          Masuk
        </button>
        {error && <p className='text-red-600 text-sm'>{error}</p>}
      </form>
    </div>
  );
}
