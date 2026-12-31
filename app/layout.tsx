import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'POS Honda Cemara Agung | Temukan Motor Honda Impianmu', description: 'Katalog motor Honda, promo DP, simulasi kredit dan konsultasi pembelian di POS Honda Cemara Agung.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
