import mongoose from 'mongoose';
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
await mongoose.connect(process.env.MONGODB_URI);
const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({ email: String, role: String }));
const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({ name: String, description: String, category: String, price: Number, stock: Number, imageUrl: String, seller: mongoose.Schema.Types.ObjectId }, { timestamps: true }));
const seller = await User.findOne({ email: (process.env.DEMO_SALES_EMAIL || 'demo-sales@rolecommerce.local').toLowerCase(), role: 'sales' });
if (!seller) throw new Error('Demo sales account missing. Run npm run seed-demo first.');

const catalog = [
  { name: 'Speckled Stoneware Mug', category: 'Home', price: 540, stock: 18, description: 'A hand-finished stoneware mug with a soft speckled glaze.' },
  { name: 'Linen Table Runner', category: 'Home', price: 890, stock: 12, description: 'A relaxed woven runner for everyday meals and slow weekends.' },
  { name: 'Woven Market Tote', category: 'Accessories', price: 760, stock: 20, description: 'A roomy reusable carryall for market mornings and daily errands.' },
  { name: 'Brass Crescent Earrings', category: 'Accessories', price: 640, stock: 14, description: 'Lightweight brushed brass earrings with an understated curve.' },
  { name: 'Desk Garden Starter Kit', category: 'Lifestyle', price: 720, stock: 16, description: 'A compact planter, soil blend, and easy-care seed mix for your desk.' },
  { name: 'Evening Journal Set', category: 'Lifestyle', price: 480, stock: 25, description: 'A linen-covered notebook and smooth-writing pen for daily notes.' },
  { name: 'Insulated Trail Bottle', category: 'Outdoors', price: 990, stock: 18, description: 'A durable double-wall steel bottle for commutes and trail walks.' },
  { name: 'Canvas Picnic Blanket', category: 'Outdoors', price: 1450, stock: 9, description: 'A foldable cotton-canvas blanket with a water-resistant backing.' },
];
for (const product of catalog) await Product.findOneAndUpdate(
  { name: product.name, seller: seller._id },
  { $set: { ...product, imageUrl: '', seller: seller._id } },
  { upsert: true, new: true },
);
console.log(`Seeded ${catalog.length} catalog products (${[...new Set(catalog.map(p => p.category))].join(', ')}) into ${mongoose.connection.name}.`);
await mongoose.disconnect();
