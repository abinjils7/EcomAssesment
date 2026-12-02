import { v2 as cloudinary } from 'cloudinary'; import { errorResponse, requireSession } from '@/lib/auth'; import { NextRequest } from 'next/server';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  try {
    requireSession(req, ['admin','sales']);
    const { image } = await req.json();
    if (!image || typeof image !== 'string' || image.length > 8_000_000) return Response.json({ error: 'Provide an image under 6 MB' }, { status: 400 });
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      return Response.json({ error: 'Cloudinary is not configured. Check its cloud name, API key, and API secret.' }, { status: 503 });
    }
    cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
    const result = await cloudinary.uploader.upload(image, { folder: 'role-commerce/products', resource_type: 'image' });
    return Response.json({ url: result.secure_url });
  } catch(e) {
    const error = e as { http_code?: number; message?: string };
    if (error.http_code === 401) return Response.json({ error: 'Cloudinary rejected its credentials. Recheck the exact API secret in .env.local.' }, { status: 502 });
    return errorResponse(e);
  }
}
