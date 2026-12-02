import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('MONGODB_URI is required. Run with node --env-file=.env.local scripts/init-db.mjs');
await mongoose.connect(uri);

// Explicitly create this project's collections in the URI's database. Existing
// collections in other databases on the same Mongo cluster are not modified.
const definitions = [
  ['users', [{ key: { email: 1 }, options: { unique: true } }]],
  ['products', [{ key: { seller: 1 } }, { key: { category: 1 } }, { key: { price: 1 } }]],
  ['carts', [{ key: { user: 1 }, options: { unique: true } }]],
  ['wishlists', [{ key: { user: 1 }, options: { unique: true } }]],
  ['orders', [{ key: { user: 1 } }, { key: { 'items.seller': 1 } }, { key: { razorpayOrderId: 1 } }]],
];

for (const [name, indexes] of definitions) {
  try { await mongoose.connection.db.createCollection(name); }
  catch (error) { if (error?.codeName !== 'NamespaceExists') throw error; }
  for (const { key, options } of indexes) await mongoose.connection.db.collection(name).createIndex(key, options || {});
}

console.log(`Database initialized: ${mongoose.connection.name}`);
console.log('Collections ready: users, products, carts, wishlists, orders');
await mongoose.disconnect();
