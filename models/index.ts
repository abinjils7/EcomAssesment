import mongoose, { Schema, models, model } from 'mongoose';

const UserSchema = new Schema({ name: { type: String, required: true }, email: { type: String, required: true, unique: true, lowercase: true }, password: { type: String, required: true, select: false }, role: { type: String, enum: ['admin','sales','user'], default: 'user' } }, { timestamps: true });
const ProductSchema = new Schema({ name: { type: String, required: true }, description: String, category: { type: String, index: true }, price: { type: Number, required: true, min: 0 }, stock: { type: Number, default: 0 }, imageUrl: String, seller: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true } }, { timestamps: true });
const CartSchema = new Schema({ user: { type: Schema.Types.ObjectId, ref: 'User', unique: true, required: true }, items: [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, quantity: { type: Number, min: 1, default: 1 } }] }, { timestamps: true });
const WishlistSchema = new Schema({ user: { type: Schema.Types.ObjectId, ref: 'User', unique: true, required: true }, products: [{ type: Schema.Types.ObjectId, ref: 'Product' }] }, { timestamps: true });
const OrderSchema = new Schema({ user: { type: Schema.Types.ObjectId, ref: 'User', required: true }, items: [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, name: String, price: Number, quantity: Number, seller: { type: Schema.Types.ObjectId, ref: 'User' } }], amount: { type: Number, required: true }, status: { type: String, enum: ['pending','paid','processing','shipped','cancelled'], default: 'pending' }, razorpayOrderId: String, razorpayPaymentId: String }, { timestamps: true });
export const User = models.User || model('User', UserSchema);
export const Product = models.Product || model('Product', ProductSchema);
export const Cart = models.Cart || model('Cart', CartSchema);
export const Wishlist = models.Wishlist || model('Wishlist', WishlistSchema);
export const Order = models.Order || model('Order', OrderSchema);
