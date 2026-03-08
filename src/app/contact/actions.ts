'use server';

import { revalidatePath } from 'next/cache';

export async function submitContact(formData: FormData) {
  const name    = formData.get('name') as string;
  const email   = formData.get('email') as string;
  const message = formData.get('message') as string;

  console.log('Contact submission:', { name, email, message });

  // Optional: refresh the page after submit
  revalidatePath('/contact');
}