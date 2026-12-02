import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';
const secret = process.env.JWT_SECRET;
export type Session = { id: string; role: 'admin'|'sales'|'user' };
export function tokenFor(user: Session) { if (!secret) throw new Error('Set JWT_SECRET'); return jwt.sign(user, secret, { expiresIn: '7d' }); }
export function sessionFrom(req: NextRequest): Session | null {
  try { const raw = req.cookies.get('session')?.value || req.headers.get('authorization')?.replace(/^Bearer /i, ''); if (!raw || !secret) return null; return jwt.verify(raw, secret) as Session; } catch { return null; }
}
export function requireSession(req: NextRequest, roles?: Session['role'][]): Session {
  const user = sessionFrom(req); if (!user) throw new Error('Unauthorized');
  if (roles && !roles.includes(user.role)) throw new Error('Forbidden'); return user;
}
export function errorResponse(error: unknown) {
  const message = error instanceof Error ? error.message : 'Server error';
  return Response.json({ error: message }, { status: message === 'Unauthorized' ? 401 : message === 'Forbidden' ? 403 : 400 });
}
