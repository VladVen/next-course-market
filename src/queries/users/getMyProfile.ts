import { useQuery } from '@tanstack/react-query';

import api from '@/actions';
import type { MyAccountType } from '@/types';

import { USERS_QUERY_KEYS } from '../constants';

export const useGetMyProfile = (enabled: boolean = true) => {
  return useQuery<MyAccountType>({
    queryKey: [USERS_QUERY_KEYS.USER_MY_PROFILE],
    queryFn: () => api.users.getMyAccount(),
    enabled,
  });
};
