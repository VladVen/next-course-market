import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

import { USER_TYPES } from '@/types';

export async function GET(request: Request) {
  try {
    // Get the token from the request
    const token = await getToken({ req: request as never });

    // If there's no token, return unauthorized
    if (!token) {
      return NextResponse.json({ isAdmin: false }, { status: 401 });
    }

    // Check if the user has the admin role
    const isAdmin = token.role === USER_TYPES.ADMIN;

    // Return the result
    return NextResponse.json({ isAdmin });
  } catch {
    return NextResponse.json(
      { isAdmin: false, error: 'error.permission.not.found' },
      { status: 401 },
    );
  }
}
