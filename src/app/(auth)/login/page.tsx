'use client';

import { useActionState } from 'react';
import { loginAction } from '@/actions/authActions';
import Link from 'next/link';

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, null);

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">Login Akun</h1>
      {state?.error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{state.error}</div>}
      <form action={action} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input name="email" type="email" required className="w-full border rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input name="password" type="password" required className="w-full border rounded-lg px-3 py-2" />
        </div>
        <button disabled={pending} className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium">
          {pending ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
      <p className="text-sm text-center mt-4">
        Belum punya akun? <Link href="/register" className="text-emerald-600 font-semibold">Daftar di sini</Link>
      </p>
    </div>
  );
}