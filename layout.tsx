import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'BETIQ — Betting intelligence', description: 'A disciplined sports betting research and performance workspace.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
