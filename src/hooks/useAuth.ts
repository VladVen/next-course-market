'use client';

import { useSession } from 'next-auth/react';

import { USER_TYPES } from '@/types';

/**
 * A custom hook that returns authentication state information
 * @returns {Object} Authentication state object
 * @returns {boolean} isLoggedIn - Whether the user is logged in
 * @returns {boolean} isLoading - Whether the authentication state is loading
 * @returns {Object|null} user - The user data if authenticated, null otherwise
 */
export function useAuth() {
  const { data: session, status } = useSession();

  const isLoggedIn = status === 'authenticated';
  const isLoading = status === 'loading';
  const user = session?.user || null;
  const isAdmin = user?.role === USER_TYPES.ADMIN;
  const isUser = user?.role === USER_TYPES.USER;

  return {
    isLoggedIn,
    isLoading,
    user,
    isAdmin,
    isUser,
  };
}
