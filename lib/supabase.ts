import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';
const supabaseSecretKey =
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  '';

// Client-side & public access (respects RLS)
export const supabase = createClient(supabaseUrl, supabasePublishableKey);

// Server-side privileged access (secret key - bypasses RLS)
export const supabaseAdmin = createClient(
  supabaseUrl,
  supabaseSecretKey || supabasePublishableKey
);
