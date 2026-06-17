'use server';

import { redirect } from 'next/navigation';
import { setApiKey, deleteApiKey } from '@/lib/cookies';

export async function saveApiKey(formData: FormData): Promise<void> {
  const key = formData.get('apiKey');
  if (typeof key !== 'string' || key.trim() === '') return;
  await setApiKey(key.trim());
  redirect('/settings?saved=1');
}

export async function clearApiKey(): Promise<void> {
  await deleteApiKey();
  redirect('/settings?cleared=1');
}
