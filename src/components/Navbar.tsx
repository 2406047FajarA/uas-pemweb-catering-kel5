import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { logoutAction } from '@/actions/authActions';

export default async function Navbar() {
  const session = await getSession();

  return (
    <nav className="bg-emerald-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="font-bold text-xl tracking-wide">
          🍱 DapurKel5 Catering
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="hover:text-emerald-200">Katalog Menu</Link>
          {session?.role === 'CUSTOMER' && (
            <Link href="/orders" className="hover:text-emerald-200">Pesanan Saya</Link>
          )}
          {session?.role === 'ADMIN' && (
            <>
              <Link href="/admin/orders" className="hover:text-emerald-200">Kelola Pesanan</Link>
              <Link href="/admin/menus" className="hover:text-emerald-200">CRUD Menu</Link>
              <Link href="/admin/kitchen" className="hover:text-emerald-200">Rekap Dapur</Link>
            </>
          )}
          {session ? (
            <form action={logoutAction}>
              <button className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded text-xs">
                Logout ({session.name})
              </button>
            </form>
          ) : (
            <div className="flex gap-2">
              <Link href="/login" className="bg-white text-emerald-700 px-3 py-1.5 rounded">Login</Link>
              <Link href="/register" className="border border-white px-3 py-1.5 rounded">Daftar</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}