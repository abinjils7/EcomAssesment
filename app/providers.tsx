'use client';
import { Provider } from 'react-redux'; import { useRef } from 'react'; import { makeStore, AppStore } from '@/store/store';
export default function Providers({ children }: { children: React.ReactNode }) { const ref = useRef<AppStore | null>(null); if (!ref.current) ref.current = makeStore(); return <Provider store={ref.current}>{children}</Provider>; }
