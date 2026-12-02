import './globals.css'; import Providers from './providers'; import SiteHeader from '@/components/site-header'; import SiteFooter from '@/components/site-footer';
export const metadata = { title: 'Morrow Market | Thoughtful everyday goods', description: 'Discover thoughtful finds from independent sellers.' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><Providers><SiteHeader/><main className="min-h-[65vh]">{children}</main><SiteFooter/></Providers></body></html>; }
