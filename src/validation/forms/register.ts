import { z } from 'zod';

import { PASSWORD_TEMPLATE } from '@/constants';
import I18n from '@/i18n';
import { email } from '@/validation/common/email';
import { firstName } from '@/validation/common/firstName';
import { password } from '@/validation/common/password';

export const RegisterFormInputSchema = z
  .object({
    fullName: firstName('login:form.firstName'),
    email,
    password: password.regex(new RegExp(PASSWORD_TEMPLATE), {
      message: I18n.t('validation:passwordScheme'),
    }),
    confirmPassword: password,
  })
  .required()
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['confirmPassword'],
        message: I18n.t('validation:passwordNotMatch'),
      });
    }
  });

export type FormSchemaType = z.infer<typeof RegisterFormInputSchema>;
