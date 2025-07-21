'use client';
import { memo } from 'react';

import { useTranslation } from 'react-i18next';

import PageContainer from '@/components/ui/page-container';

import { useGetMyProfile } from '@/queries/users/getMyProfile';
import type { MyAccountType } from '@/types';

import ChangeProfilePasswordForm from './components/ChangeProfilePasswordForm';
import ClientForm from './components/ClientForm';

const Profile = () => {
  const { data, isLoading } = useGetMyProfile();

  const { t } = useTranslation('clients');

  return (
    <PageContainer header={{ title: t('myProfile') }} isLoading={isLoading}>
      <ClientForm profile={data as MyAccountType} />
      <ChangeProfilePasswordForm />
    </PageContainer>
  );
};

export default memo(Profile);
