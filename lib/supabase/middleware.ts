import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

function getAllowedAdminEmails(): string[] {
  const envEmails = process.env.ADMIN_ALLOWED_EMAILS || '';
  return envEmails
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabasePublishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const allowedEmails = getAllowedAdminEmails();
  let isAuthenticated = false;

  if (supabaseUrl && supabasePublishableKey && allowedEmails.length > 0) {
    try {
      const supabase = createServerClient(supabaseUrl, supabasePublishableKey, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            supabaseResponse = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            );
          },
        },
      });

      // Verify the session directly with Supabase Auth (do not trust raw/unverified cookies)
      const {
        data: { user },
      } = await supabase.auth.getUser();

      isAuthenticated = Boolean(
        user?.email && allowedEmails.includes(user.email.trim().toLowerCase())
      );
    } catch {
      isAuthenticated = false;
    }
  }

  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginPage = pathname === '/admin/login';
  const isAdminApiRoute = pathname.startsWith('/api/admin');
  const isAuthApiRoute = pathname.startsWith('/api/admin/auth');

  // Protect Admin API routes
  if (isAdminApiRoute && !isAuthApiRoute) {
    if (!isAuthenticated) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized. Admin authentication required.' },
        { status: 401 }
      );
    }
  }

  // Protect Admin UI pages
  if (isAdminRoute) {
    if (!isLoginPage && !isAuthenticated) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/login';
      const redirectResponse = NextResponse.redirect(url);
      supabaseResponse.cookies.getAll().forEach((cookie) => {
        redirectResponse.cookies.set(cookie);
      });
      return redirectResponse;
    }

    if (isLoginPage && isAuthenticated) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/dashboard';
      const redirectResponse = NextResponse.redirect(url);
      supabaseResponse.cookies.getAll().forEach((cookie) => {
        redirectResponse.cookies.set(cookie);
      });
      return redirectResponse;
    }
  }

  return supabaseResponse;
}
