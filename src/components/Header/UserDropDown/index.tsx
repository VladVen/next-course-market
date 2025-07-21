'use client';
import React from 'react';

import { useQueryClient } from '@tanstack/react-query';
import { CircleUser, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { useTranslation } from 'react-i18next';

import DropDown from '@/components/DropDown';

import { useAuth } from '@/hooks';
import { useGetMyProfile } from '@/queries/users/getMyProfile';

const UserDropDown = () => {
  const { t } = useTranslation('header');
  const router = useRouter();
  const queryClient = useQueryClient();

  const { isLoggedIn, isLoading, user, isUser } = useAuth();

  const { data, isLoading: isLoadingProfile } = useGetMyProfile(isLoggedIn);

  // Show loading indicator while authentication state is being determined
  if (isLoading || isLoadingProfile) {
    return <Loader2 className="h-5 w-5 animate-spin" />;
  }

  const dropdownItems = [
    {
      label: t('login'),
      action: () => router.push('/login'),
      hidden: isLoggedIn,
    },
    {
      label: t('createCourse'),
      action: () => router.push('/courses/create'),
      hidden: isUser || !isLoggedIn,
    },
    {
      label: t('profile'),
      action: () => router.push('/profile'),
      hidden: !isUser || !isLoggedIn,
    },
    {
      label: t('library'),
      action: () => router.push('/library'),
      hidden: !isUser || !isLoggedIn,
    },
    {
      label: t('logout'),
      action: () =>
        signOut({ redirect: false }).then(() => {
          router.push('/');
          queryClient.clear();
        }),
      hidden: !isLoggedIn,
    },
  ];

  return (
    <DropDown
      trigger={<CircleUser />}
      label={data?.name || user?.name || undefined}
      items={dropdownItems}
    />
  );
};

export default React.memo(UserDropDown);
