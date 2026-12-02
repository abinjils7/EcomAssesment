import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;
let cached = (global as typeof globalThis & { mongoose?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } }).mongoose;
if (!cached) cached = (global as typeof globalThis & { mongoose?: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } }).mongoose = { conn: null, promise: null };
export async function connectDB() {
  if (!uri) throw new Error('Set MONGODB_URI in .env.local');
  if (cached!.conn) return cached!.conn;
  if (!cached!.promise) cached!.promise = mongoose.connect(uri).then((m) => m);
  cached!.conn = await cached!.promise;
  return cached!.conn;
}
