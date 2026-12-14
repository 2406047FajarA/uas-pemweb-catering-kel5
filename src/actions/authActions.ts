'use server';

import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { createSession, destroySession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function registerAction(prevState: any, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;

  if (!name || !email || !password) {
    return { error: 'Nama, email, dan password wajib diisi.' };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: 'Email sudah terdaftar.' };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, phone, address, role: 'CUSTOMER' },
  });

  await createSession({ id: user.id, name: user.name, email: user.email, role: user.role });
  redirect('/');
}

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return { error: 'Email atau password salah.' };
  }

  await createSession({ id: user.id, name: user.name, email: user.email, role: user.role });
  if (user.role === 'ADMIN') {
    redirect('/admin/orders');
  }
  redirect('/');
}

export async function logoutAction() {
  await destroySession();
  redirect('/login');
}