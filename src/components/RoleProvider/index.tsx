'use client';

import { useEffect } from 'react';

import Cookies from 'js-cookie';
import { useSession } from 'next-auth/react';

/**
 * A component that sets the user role in a cookie for middleware access
 */
export function RoleProvider() {
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user?.role) {
      // Set the user role in a cookie for middleware access
      Cookies.set('user-role', session.user.role, {
        expires: 1, // 1 day
        path: '/',
        sameSite: 'strict',
      });
    } else {
      // Remove the cookie if there's no role
      Cookies.remove('user-role');
    }
  }, [session]);

  // This component doesn't render anything
  return null;
}
