import { useMutation } from '@tanstack/react-query';

import api from '@/actions';
import type { ChangePasswordType, QueryError } from '@/types';

const useChangePassword = () => {
  const changePasswordMutation = useMutation<
    void,
    QueryError,
    ChangePasswordType
  >({
    mutationFn: passwordData => api.users.changePassword(passwordData),
  });

  return changePasswordMutation;
};

export default useChangePassword;
