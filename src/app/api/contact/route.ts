import { NextResponse } from 'next/server';
import { ContactSchema } from '@/lib/validators';
import { prisma } from '@/lib/db';
import { sendContactEmail } from '@/lib/mailer';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot check: jika field 'website' diisi, kemungkinan spam
    if (body.website && body.website.trim() !== '') {
      console.warn('🚫 Spam terdeteksi dari bot.');
      return NextResponse.json(
        { ok: false, error: 'Spam detected.' },
        { status: 400 }
      );
    }

    // Validasi data menggunakan Zod
    const parsed = ContactSchema.parse(body);

    // Simpan ke database
    const saved = await prisma.contactMessage.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        subject: parsed.subject,
        message: parsed.message,
      },
    });

    console.log('✅ Pesan disimpan ke database:', saved.id);

    // Kirim email notifikasi
    try {
      await sendContactEmail(parsed);
      console.log(
        '📨 Email notifikasi berhasil dikirim ke:',
        process.env.SMTP_TO
      );
    } catch (emailErr) {
      console.error('❌ Gagal mengirim email:', emailErr);
      // Email gagal tidak menghentikan proses utama
    }

    return NextResponse.json({ ok: true, messageId: saved.id });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Bad Request';
    console.error('❌ Error saat proses kontak:', msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 400 });
  }
}
