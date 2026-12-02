'use client';
import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Search, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useMeQuery, useProductsQuery } from '@/store/api';
import ProductCard from '@/components/product-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const categories = ['All finds', 'Home', 'Accessories', 'Lifestyle', 'Outdoors'];
export default function Home() {
  const [search, setSearch] = useState(''); const [category, setCategory] = useState('All finds'); const [min, setMin] = useState(''); const [max, setMax] = useState('');
  const query = new URLSearchParams({ ...(search ? { q: search } : {}), ...(category !== 'All finds' ? { category } : {}), ...(min ? { min } : {}), ...(max ? { max } : {}) }).toString();
  const { data: products = [], isLoading } = useProductsQuery(query); const { data: me, isLoading: loadingMe } = useMeQuery(); const currentUser = loadingMe ? { role: 'loading' } : me?.user;
  return <>
    <section className="container pt-8 sm:pt-12">
      <div className="relative overflow-hidden rounded-3xl bg-[#e8efe8] px-6 py-9 sm:px-12 sm:py-14 lg:px-16">
        <div className="absolute -right-12 -top-16 size-80 rounded-full border-[36px] border-white/40 sm:right-12 sm:top-[-8rem] sm:size-[30rem]"/><div className="absolute bottom-[-5rem] right-[20%] size-52 rounded-full bg-[#d8e4d7]/70 blur-2xl"/>
        <div className="relative max-w-2xl"><Badge variant="secondary" className="mb-5 gap-1.5 px-3 py-1"><Sparkles className="size-3.5"/> Curated for slower, better living</Badge><h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-.04em] sm:text-6xl">Find the little things that make a day.</h1><p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">Good design. Independent makers. Useful pieces that feel right at home.</p><Button className="mt-7" size="lg" onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}>Explore the collection <ArrowDownRight className="ml-2 size-4"/></Button></div>
        <div className="relative mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground/70 sm:mt-12"><span className="inline-flex items-center gap-2"><Truck className="size-4 text-primary"/> Thoughtful shipping</span><span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-primary"/> Secure checkout</span></div>
      </div>
    </section>
    <section id="shop" className="container scroll-mt-24 py-14 sm:py-20">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-primary">The collection</p><h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">A few good finds</h2><p className="mt-2 text-muted-foreground">Browse pieces picked for everyday use and long-term love.</p></div><div className="relative w-full sm:max-w-xs"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"/><Input className="pl-9" placeholder="Search the collection" value={search} onChange={(e) => setSearch(e.target.value)}/></div></div>
      <div className="mt-7 flex flex-wrap gap-2">{categories.map((item) => <Button key={item} size="sm" variant={category === item ? 'secondary' : 'ghost'} onClick={() => setCategory(item)}>{item}</Button>)}</div>
      <div className="mt-4 flex flex-wrap items-center gap-2"><span className="mr-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Price</span><Input aria-label="Minimum price" type="number" min="0" className="h-9 w-28" placeholder="Min ₹" value={min} onChange={(e) => setMin(e.target.value)}/><span className="text-muted-foreground">to</span><Input aria-label="Maximum price" type="number" min="0" className="h-9 w-28" placeholder="Max ₹" value={max} onChange={(e) => setMax(e.target.value)}/><span className="ml-auto text-sm text-muted-foreground">{products.length} {products.length === 1 ? 'item' : 'items'}</span></div>
      {isLoading ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-xl bg-muted"/>)}</div> : products.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{products.map((product: any) => <ProductCard key={product._id} product={product} user={currentUser}/>)}</div> : <div className="mt-8 rounded-2xl border border-dashed bg-white px-6 py-16 text-center"><div className="mx-auto grid size-12 place-items-center rounded-full bg-secondary text-primary"><Search className="size-5"/></div><h3 className="mt-4 text-lg font-semibold">Nothing in this collection yet</h3><p className="mt-1 text-sm text-muted-foreground">Try another category or clear your search.</p><Button variant="outline" className="mt-4" onClick={() => { setCategory('All finds'); setSearch(''); setMin(''); setMax(''); }}>Clear filters <ArrowRight className="ml-2 size-4"/></Button></div>}
    </section>
  </>;
}
