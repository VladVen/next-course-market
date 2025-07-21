import type { MyAccountType, UpdateMyAccountType, ChangePasswordType } from '@/types';

import apiClient from './apiClient';

const usersService = {
  getMyAccount: async (): Promise<MyAccountType> => {
    const { data } = await apiClient.get<MyAccountType>('/users/me');
    return data;
  },

  updateMyAccount: async (args: UpdateMyAccountType): Promise<void> => {
    await apiClient.put<MyAccountType>('/users/me', args);
  },

  changePassword: async (args: ChangePasswordType): Promise<void> => {
    await apiClient.put('/users/me/password', args);
  },
};

export default usersService;
