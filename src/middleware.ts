import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Untuk produksi, gunakan penyimpanan durable (mis. Redis/Upstash) agar efektif di serverless.
const windowMs = 60_000; // 1 menit
const maxReq = 5;
const buckets = new Map<string, { count: number; resetAt: number }>();

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === '/api/contact' && req.method === 'POST') {
    // Ambil IP dari header
    const forwardedFor = req.headers.get('x-forwarded-for');
    const ip =
      forwardedFor?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    const now = Date.now();
    const entry = buckets.get(ip);

    if (!entry || now > entry.resetAt) {
      buckets.set(ip, { count: 1, resetAt: now + windowMs });
    } else {
      entry.count += 1;
      if (entry.count > maxReq) {
        return NextResponse.json(
          {
            ok: false,
            error: 'Terlalu banyak permintaan, coba lagi sebentar.',
          },
          { status: 429 }
        );
      }
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/api/contact'],
};
