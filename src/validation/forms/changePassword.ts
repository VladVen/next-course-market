import { z } from 'zod';

import { PASSWORD_TEMPLATE } from '@/constants';
import I18n from '@/i18n';
import { password } from '@/validation/common/password';

export const ChangePasswordInputSchema = z
  .object({
    currentPassword: password.regex(new RegExp(PASSWORD_TEMPLATE), {
      message: I18n.t('validation:passwordScheme'),
    }),
    newPassword: password.regex(new RegExp(PASSWORD_TEMPLATE), {
      message: I18n.t('validation:passwordScheme'),
    }),
  })
  .required()
  .refine(data => data.currentPassword !== data.newPassword, {
    message: I18n.t('validation:passwordMatch'),
    path: ['newPassword'],
  });

export type FormSchemaType = z.infer<typeof ChangePasswordInputSchema>;
