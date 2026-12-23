import { NextRequest, NextResponse } from 'next/server';
import { getAllowedAdminEmails, isValidAdminEmail } from '@/lib/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || typeof email !== 'string' || !password || typeof password !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    if (getAllowedAdminEmails().length === 0) {
      console.error('ADMIN_ALLOWED_EMAILS environment variable is not configured.');
      return NextResponse.json(
        { success: false, error: 'Admin access is not configured on the server.' },
        { status: 500 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidAdminEmail(normalizedEmail)) {
      return NextResponse.json(
        { success: false, error: 'Access denied. This email is not authorized for the Studio24 Admin Portal.' },
        { status: 403 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (error || !data?.user?.email) {
      return NextResponse.json(
        { success: false, error: 'Invalid admin credentials provided.' },
        { status: 401 }
      );
    }

    const authenticatedEmail = data.user.email.trim().toLowerCase();
    if (!isValidAdminEmail(authenticatedEmail)) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { success: false, error: 'Access denied. This email is not authorized for the Studio24 Admin Portal.' },
        { status: 403 }
      );
    }

    const response = NextResponse.json({
      success: true,
      message: 'Authentication successful. Welcome to Studio24 Atelier Portal.',
      user: { id: data.user.id, email: authenticatedEmail },
    });

    // Clear any leftover legacy cookie from previous versions
    response.cookies.delete('studio24_admin_session');

    return response;
  } catch (err: any) {
    console.error('Login error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'An unexpected authentication error occurred.' },
      { status: 500 }
    );
  }
}

