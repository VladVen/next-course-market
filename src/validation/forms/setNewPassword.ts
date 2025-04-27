import { z } from 'zod';

import { PASSWORD_TEMPLATE } from '@/constants';
import I18n from '@/i18n';
import { password } from '@/validation/common/password';

export const SetNewPasswordInputSchema = z
  .object({
    password: password.regex(new RegExp(PASSWORD_TEMPLATE), {
      message: I18n.t('validation:passwordScheme'),
    }),
    confirmPassword: password,
  })
  .required()
  .refine(data => data.password === data.confirmPassword, {
    message: I18n.t('validation:passwordNotMatch'),
    path: ['confirmPassword'],
  });

export type FormSchemaType = z.infer<typeof SetNewPasswordInputSchema>;
