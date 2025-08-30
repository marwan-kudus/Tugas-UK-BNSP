import { NextResponse } from 'next/server';
import { login, setSession } from '@/lib/auth';

export async function POST(req: Request) {
  const fd = await req.formData();
  const username = fd.get('username')?.toString() ?? '';
  const password = fd.get('password')?.toString() ?? '';

  if (login(username, password)) {
    setSession();
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
