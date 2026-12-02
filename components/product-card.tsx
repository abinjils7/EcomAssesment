'use client';
import { useState } from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useAddCartMutation, useAddWishlistMutation, useDeleteProductMutation } from '@/store/api';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ProductCard({ product, user }: { product: any; user?: any }) {
  const [add, adding] = useAddCartMutation();
  const [save, saving] = useAddWishlistMutation();
  const [remove, removing] = useDeleteProductMutation();
  const [message, setMessage] = useState('');
  const canManage = user?.role === 'admin' || (user?.role === 'sales' && String(user?._id) === String(product.seller?._id));
  const showShopperActions = !user || user.role === 'user';
  async function run(action: 'cart'|'wishlist'|'delete') {
    setMessage('');
    try {
      if (action === 'cart') { await add({ productId: product._id }).unwrap(); setMessage('Added to your cart.'); }
      if (action === 'wishlist') { await save(product._id).unwrap(); setMessage('Saved to your wishlist.'); }
      if (action === 'delete') { await remove(product._id).unwrap(); setMessage('Product deleted.'); }
    } catch (error: any) { setMessage(error?.data?.error || (user ? 'This action is unavailable for your role.' : 'Sign in to use this feature.')); }
  }
  return <Card className="group overflow-hidden border-border/70 transition-all hover:-translate-y-0.5 hover:shadow-soft">
    <div className="relative aspect-[4/3] overflow-hidden bg-secondary/70">
      {product.imageUrl ? <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"/> : <div className="grid h-full place-items-center bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50 text-5xl text-emerald-900/30">✳</div>}
      <Badge variant="secondary" className="absolute left-3 top-3 shadow-sm">{product.category || 'Everyday'}</Badge>
      {showShopperActions && <Button size="icon" variant="secondary" className="absolute right-3 top-3 rounded-full shadow-sm" aria-label="Save to wishlist" onClick={() => run('wishlist')} disabled={saving.isLoading}><Heart className="size-4"/></Button>}
    </div>
    <CardContent className="p-4">
      <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold tracking-tight">{product.name}</h3><p className="mt-1 line-clamp-2 min-h-10 text-sm text-muted-foreground">{product.description || 'A considered find for your everyday.'}</p></div><p className="whitespace-nowrap text-base font-bold text-primary">₹{Number(product.price).toLocaleString('en-IN')}</p></div>
      <div className="mt-4 flex gap-2">{showShopperActions && <Button className="flex-1" size="sm" onClick={() => run('cart')} disabled={adding.isLoading}><ShoppingBag className="mr-2 size-4"/>{adding.isLoading ? 'Adding…' : 'Add to cart'}</Button>}{canManage && <Button size="icon" variant="outline" aria-label="Delete product" title="Delete product" onClick={() => run('delete')} disabled={removing.isLoading}><Trash2 className="size-4 text-destructive"/></Button>}</div>
      {message && <Alert variant={message.includes('deleted') || message.includes('Added') || message.includes('Saved') ? 'default' : 'destructive'} className="mt-3 px-3 py-2"><AlertDescription>{message}</AlertDescription></Alert>}
    </CardContent>
  </Card>;
}
