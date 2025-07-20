'use client';
import React from 'react';

import { CircleUser, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { useTranslation } from 'react-i18next';

import DropDown from '@/components/DropDown';

import { useAuth } from '@/hooks';

const UserDropDown = () => {
  const { t } = useTranslation('header');
  const router = useRouter();
  const { isLoggedIn, isLoading, user, isUser } = useAuth();

  // Show loading indicator while authentication state is being determined
  if (isLoading) {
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
      label: t('library'),
      action: () => router.push('/library'),
      hidden: !isUser || !isLoggedIn,
    },
    {
      label: t('logout'),
      action: () =>
        signOut({ redirect: false }).then(() => {
          router.push('/');
        }),
      hidden: !isLoggedIn,
    },
  ];

  return (
    <DropDown
      trigger={<CircleUser />}
      label={user?.name ? user.name : undefined}
      items={dropdownItems}
    />
  );
};

export default React.memo(UserDropDown);
