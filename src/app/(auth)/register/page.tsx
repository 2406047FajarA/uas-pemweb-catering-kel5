'use client';

import { useActionState } from 'react';
import { registerAction } from '@/actions/authActions';

export default function RegisterPage() {
  const [state, action, pending] = useActionState(registerAction, null);

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow mt-6">
      <h1 className="text-2xl font-bold mb-6 text-center">Daftar Pelanggan Baru</h1>
      {state?.error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{state.error}</div>}
      <form action={action} className="space-y-4">
        <input name="name" placeholder="Nama Lengkap" required className="w-full border rounded-lg px-3 py-2" />
        <input name="email" type="email" placeholder="Email" required className="w-full border rounded-lg px-3 py-2" />
        <input name="password" type="password" placeholder="Password" required className="w-full border rounded-lg px-3 py-2" />
        <input name="phone" placeholder="No. WhatsApp" required className="w-full border rounded-lg px-3 py-2" />
        <textarea name="address" placeholder="Alamat Pengiriman Default" required className="w-full border rounded-lg px-3 py-2" />
        <button disabled={pending} className="w-full bg-emerald-600 text-white py-2 rounded-lg font-medium">
          {pending ? 'Mendaftar...' : 'Daftar Sekarang'}
        </button>
      </form>
    </div>
  );
}