import { type NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

import { USER_TYPES } from '@/types';

/**
 * Middleware to check if a user is authenticated (logged in)
 * @param request - The incoming request object
 * @returns NextResponse or null if authenticated
 */
export async function checkUserAuthentication(request: NextRequest) {
  try {
    // Get the token from the request
    const token = await getToken({ req: request });

    // If there's no token, return unauthorized
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'error.unauthorized' },
        { status: 401 },
      );
    }

    // If authenticated, return null (allowing the request to proceed)
    return null;
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'error.server.failure',
      },
      { status: 500 },
    );
  }
}

/**
 * Middleware to check if a user is authenticated and has admin role
 * @param request - The incoming request object
 * @returns NextResponse or null if authorized
 */
export async function checkAdminAuthorization(request: NextRequest) {
  try {
    // Get the token from the request
    const token = await getToken({ req: request });

    // If there's no token, return unauthorized
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'error.unauthorized' },
        { status: 401 },
      );
    }

    // Check if the user has the admin role
    if (token.role !== USER_TYPES.ADMIN) {
      return NextResponse.json(
        { success: false, error: 'error.permission.not.found' },
        { status: 403 },
      );
    }

    // If authorized, return null (allowing the request to proceed)
    return null;
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: 'error.server.failure',
      },
      { status: 500 },
    );
  }
}
