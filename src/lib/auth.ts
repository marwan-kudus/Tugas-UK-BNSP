import { cookies } from 'next/headers';

const ADMIN_USER = process.env.ADMIN_USER ?? 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS ?? 'rahasia';

export function login(username: string, password: string): boolean {
  return username === ADMIN_USER && password === ADMIN_PASS;
}

export function setSession() {
  cookies().set('admin_session', 'active', { httpOnly: true });
}

export function isAuthenticated(): boolean {
  return cookies().get('admin_session')?.value === 'active';
}
