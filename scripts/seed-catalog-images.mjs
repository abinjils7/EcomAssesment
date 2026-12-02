import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';

if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
for (const key of ['CLOUDINARY_CLOUD_NAME','CLOUDINARY_API_KEY','CLOUDINARY_API_SECRET']) if (!process.env[key]) throw new Error(`${key} is required`);
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
await mongoose.connect(process.env.MONGODB_URI);
const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({ email: String, role: String }));
const Product = mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({ name: String, imageUrl: String, seller: mongoose.Schema.Types.ObjectId }));
const seller = await User.findOne({ email: (process.env.DEMO_SALES_EMAIL || 'demo-sales@rolecommerce.local').toLowerCase(), role: 'sales' });
if (!seller) throw new Error('Demo sales account missing. Run npm run seed-demo first.');

const catalog = [
  ['Speckled Stoneware Mug', 'photo-1514228742587-6b1558fcca3d'],
  ['Linen Table Runner', 'photo-1414235077428-338989a2e8c0'],
  ['Woven Market Tote', 'photo-1590874103328-eac38a683ce7'],
  ['Brass Crescent Earrings', 'photo-1611652022419-a9419f74343d'],
  ['Desk Garden Starter Kit', 'photo-1485955900006-10f4d324d411'],
  ['Evening Journal Set', 'photo-1455390582262-044cdead277a'],
  ['Insulated Trail Bottle', 'photo-1602143407151-7111542de6e8'],
  ['Canvas Picnic Blanket', 'photo-1527529482837-4698179dc6ce'],
];
for (const [name, photoId] of catalog) {
  const source = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1000&q=85`;
  const asset = await cloudinary.uploader.upload(source, {
    folder: 'role-commerce/products', public_id: `seed-${photoId}`, overwrite: true, resource_type: 'image',
    transformation: [{ width: 1000, height: 1000, crop: 'fill', gravity: 'auto', quality: 'auto', fetch_format: 'auto' }],
  });
  const result = await Product.findOneAndUpdate({ name, seller: seller._id }, { $set: { imageUrl: asset.secure_url } }, { new: true });
  if (!result) throw new Error(`Product not found for image: ${name}`);
}
console.log(`Uploaded ${catalog.length} product photos to Cloudinary and linked them in MongoDB (${mongoose.connection.name}).`);
await mongoose.disconnect();
