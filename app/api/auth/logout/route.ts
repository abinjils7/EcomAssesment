export async function POST() { const r = Response.json({ ok: true }); r.headers.append('Set-Cookie', 'session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0'); return r; }
