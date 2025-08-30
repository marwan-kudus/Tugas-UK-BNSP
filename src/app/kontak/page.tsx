'use client';

import { useState } from 'react';
import Section from '@/components/Section';
import { ContactSchema } from '@/lib/validators';

type StatusType = 'idle' | 'loading' | 'success' | 'error';

export default function ContactPage() {
  const [status, setStatus] = useState<StatusType>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setStatus('loading');

    const form = e.currentTarget;
    const fd = new FormData(form);

    const data = {
      name: (fd.get('name') || '').toString().trim(),
      email: (fd.get('email') || '').toString().trim(),
      subject: (fd.get('subject') || '').toString().trim(),
      message: (fd.get('message') || '').toString().trim(),
      website: (fd.get('website') || '').toString(),
    };

    const parsed = ContactSchema.safeParse(data);
    if (!parsed.success) {
      setStatus('error');
      setError(parsed.error.issues.map((issue) => issue.message).join('; '));
      return;
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || 'Gagal mengirim pesan.');
      }

      setStatus('success');
      if (form instanceof HTMLFormElement) {
        form.reset(); // ✅ hanya jika form valid
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan tidak diketahui.';
      setError(message);
      setStatus('error');
    }
  }

  return (
    <Section title='Hubungi Kami'>
      <form onSubmit={onSubmit} className='max-w-xl space-y-4'>
        <input
          type='text'
          name='website'
          className='hidden'
          tabIndex={-1}
          aria-hidden='true'
        />

        <div>
          <label htmlFor='name' className='block text-sm font-medium'>
            Nama
          </label>
          <input
            id='name'
            name='name'
            required
            className='mt-1 w-full rounded border px-3 py-2'
          />
        </div>

        <div>
          <label htmlFor='email' className='block text-sm font-medium'>
            Email
          </label>
          <input
            id='email'
            name='email'
            type='email'
            required
            className='mt-1 w-full rounded border px-3 py-2'
          />
        </div>

        <div>
          <label htmlFor='subject' className='block text-sm font-medium'>
            Subjek
          </label>
          <input
            id='subject'
            name='subject'
            required
            className='mt-1 w-full rounded border px-3 py-2'
          />
        </div>

        <div>
          <label htmlFor='message' className='block text-sm font-medium'>
            Pesan
          </label>
          <textarea
            id='message'
            name='message'
            rows={5}
            required
            className='mt-1 w-full rounded border px-3 py-2'
          />
        </div>

        <button
          type='submit'
          disabled={status === 'loading'}
          className='inline-flex items-center rounded bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 disabled:opacity-50'
        >
          {status === 'loading' ? 'Mengirim...' : 'Kirim'}
        </button>

        {status === 'success' && (
          <p className='text-green-700 text-sm mt-2'>
            ✅ Terima kasih! Pesan Anda telah terkirim.
          </p>
        )}

        {status === 'error' && error && (
          <p className='text-red-700 text-sm mt-2'>❌ {error}</p>
        )}
      </form>
    </Section>
  );
}
