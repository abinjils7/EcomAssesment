import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import fs from 'node:fs';

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
const accounts = [
  { key: 'ADMIN', role: 'admin', name: 'Demo Admin' },
  { key: 'SALES', role: 'sales', name: 'Demo Seller' },
  { key: 'USER', role: 'user', name: 'Demo Shopper' },
].map((account) => {
  const emailKey = `DEMO_${account.key}_EMAIL`;
  const passwordKey = `DEMO_${account.key}_PASSWORD`;
  const email = process.env[emailKey] || `demo-${account.key.toLowerCase()}@rolecommerce.local`;
  const password = process.env[passwordKey] || crypto.randomBytes(18).toString('base64url');
  process.env[emailKey] = email;
  process.env[passwordKey] = password;
  return { ...account, email, password };
});

let envText = fs.readFileSync('.env.local', 'utf8');
for (const account of accounts) {
  for (const [key, value] of [[`DEMO_${account.key}_EMAIL`, account.email], [`DEMO_${account.key}_PASSWORD`, account.password]]) {
    const matcher = new RegExp(`^${key}=.*$`, 'm');
    if (matcher.test(envText)) envText = envText.replace(matcher, `${key}=${value}`);
    else envText += `\n${key}=${value}`;
  }
}
fs.writeFileSync('.env.local', envText);

await mongoose.connect(process.env.MONGODB_URI);
const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({ name: String, email: { type: String, unique: true, lowercase: true }, password: String, role: { type: String, enum: ['admin','sales','user'] } }, { timestamps: true }));
const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({ name: String, description: String, category: String, price: Number, stock: Number, imageUrl: String, seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }, { timestamps: true }));
const saved = {};
for (const account of accounts) {
  const user = await User.findOneAndUpdate(
    { email: account.email.toLowerCase() },
    { $set: { name: account.name, email: account.email.toLowerCase(), password: await bcrypt.hash(account.password, 12), role: account.role } },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  saved[account.role] = user;
}
const products = [
  { name: 'Everyday Ceramic Mug', description: 'Hand-finished stoneware mug for your daily coffee or tea.', category: 'Home', price: 499, stock: 24 },
  { name: 'Woven Market Tote', description: 'Lightweight reusable tote with a roomy everyday carry size.', category: 'Accessories', price: 799, stock: 15 },
  { name: 'Desk Garden Starter Kit', description: 'A compact planter kit to bring a little green to your desk.', category: 'Lifestyle', price: 699, stock: 10 },
  { name: 'Trail Thermos Bottle', description: 'Insulated stainless steel bottle for commutes and weekend walks.', category: 'Outdoors', price: 999, stock: 12 },
];
for (const item of products) {
  await Product.findOneAndUpdate(
    { name: item.name, seller: saved.sales._id },
    { $set: { ...item, imageUrl: '', seller: saved.sales._id } },
    { upsert: true, new: true },
  );
}
console.log(`Seeded ${accounts.length} accounts and ${products.length} products in ${mongoose.connection.name}.`);
console.log('Test account credentials:');
for (const account of accounts) console.log(`${account.role}: ${account.email} / ${account.password}`);
await mongoose.disconnect();
