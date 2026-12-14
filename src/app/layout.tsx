import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'DapurKel5 - Platform Catering & Paket Makanan Harian',
  description: 'Tugas Besar Praktikum Pemrograman Web - Kelompok 5',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-800 min-h-screen">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}