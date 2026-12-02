'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Heart, Leaf, LogOut, PackageCheck, ShoppingBag, UserRound } from 'lucide-react';
import { useCartQuery, useMeQuery } from '@/store/api';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function SiteHeader() {
  const path = usePathname();
  const { data: me, isLoading: loadingMe } = useMeQuery();
  const shopper = me?.user?.role === 'user';
  const showShopperLinks = !loadingMe && (!me?.user || shopper);
  const { data: cart } = useCartQuery(undefined, { skip: !shopper });
  const count = (cart?.items || []).reduce((n: number, item: any) => n + item.quantity, 0);
  async function logout() { await fetch('/api/auth/logout', { method: 'POST' }); window.location.assign('/'); }
  const navLink = (href: string, label: string, icon: React.ReactNode) => <Link href={href} className={cn('relative inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground', path === href && 'bg-secondary text-secondary-foreground')}>{icon}{label}</Link>;

  return <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
    <div className="container flex h-16 items-center justify-between gap-3">
      <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Morrow Market home"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><Leaf className="size-5"/></span><span className="text-lg font-bold tracking-tight">morrow<span className="text-primary">.</span><span className="ml-2 hidden text-xs font-normal text-muted-foreground sm:inline">market</span></span></Link>
      <nav className="flex items-center gap-1">
        {navLink('/', 'Shop', <PackageCheck className="size-4"/>)}
        {showShopperLinks && <>{navLink('/wishlist', 'Saved', <Heart className="size-4"/>)}<Link href="/cart" className={cn('relative inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground', path === '/cart' && 'bg-secondary text-secondary-foreground')}><ShoppingBag className="size-4"/>Cart{shopper && count > 0 && <Badge className="ml-0.5 h-5 min-w-5 justify-center px-1 text-[10px]">{count}</Badge>}</Link></>}
        {me?.user ? <>
          <Link href="/orders" className="hidden rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground md:block">Orders</Link>
          {(me.user.role === 'admin' || me.user.role === 'sales') && <Link href="/dashboard" className={buttonVariants({ variant: 'outline', size: 'sm', className: 'ml-1 hidden sm:inline-flex' })}>Dashboard <ArrowRight className="ml-2 size-3.5"/></Link>}
          <Badge variant="secondary" className="ml-1 hidden capitalize sm:inline-flex">{me.user.role}</Badge>
          <Button variant="ghost" size="icon" aria-label="Sign out" title="Sign out" onClick={logout}><LogOut className="size-4"/></Button>
        </> : <Link href="/login" className={buttonVariants({ size: 'sm', className: 'ml-1' })}><UserRound className="mr-2 size-4"/>Sign in</Link>}
      </nav>
    </div>
  </header>;
}
