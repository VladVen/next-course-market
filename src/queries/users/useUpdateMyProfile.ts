import { useMutation, useQueryClient } from '@tanstack/react-query';

import api from '@/actions';
import type { QueryError, UpdateMyAccountType } from '@/types';

import { USERS_QUERY_KEYS } from '../constants';

const useUpdateMtProfile = () => {
  const queryClient = useQueryClient();

  const updateUser = useMutation<void, QueryError, UpdateMyAccountType>({
    mutationFn: userData => api.users.updateMyAccount(userData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [USERS_QUERY_KEYS.USER_MY_PROFILE],
      });
    },
  });

  return updateUser;
};

export default useUpdateMtProfile;
