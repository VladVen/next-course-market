import { z } from 'zod';

import { PASSWORD_TEMPLATE } from '@/constants';
import I18n from '@/i18n';
import { email } from '@/validation/common/email';
import { firstName } from '@/validation/common/firstName';
import { lastName } from '@/validation/common/lastName';
import { password } from '@/validation/common/password';

export const SignUpFormInputSchema = z
  .object({
    firstName: firstName('login:form.firstName'),
    lastName: lastName('login:form.lastName'),
    email,
    password: password.regex(new RegExp(PASSWORD_TEMPLATE), {
      message: I18n.t('validation:passwordScheme'),
    }),
    confirmPassword: password,
    terms: z.literal<boolean>(true, {
      errorMap: () => ({ message: I18n.t('validation:terms') }),
    }),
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

export type FormSchemaType = z.infer<typeof SignUpFormInputSchema>;
