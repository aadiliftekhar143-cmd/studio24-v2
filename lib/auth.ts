import { createServerSupabaseClient } from '@/lib/supabase/server';

export function getAllowedAdminEmails(): string[] {
  const envEmails = process.env.ADMIN_ALLOWED_EMAILS || '';
  return envEmails
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isValidAdminEmail(email: string): boolean {
  return getAllowedAdminEmails().includes(email.trim().toLowerCase());
}

export async function getAdminSession(): Promise<{ id: string; email: string } | null> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data?.user?.email) {
      return null;
    }

    const normalizedEmail = data.user.email.trim().toLowerCase();
    if (!isValidAdminEmail(normalizedEmail)) {
      return null;
    }

    return { id: data.user.id, email: normalizedEmail };
  } catch {
    return null;
  }
}
