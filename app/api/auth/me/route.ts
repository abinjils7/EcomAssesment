import { connectDB } from '@/lib/db'; import { User } from '@/models'; import { sessionFrom } from '@/lib/auth'; import { NextRequest } from 'next/server';
export const runtime = 'nodejs';
export async function GET(req: NextRequest) { const s = sessionFrom(req); if (!s) return Response.json({ user: null }); await connectDB(); const user = await User.findById(s.id).select('name email role'); return Response.json({ user }); }
