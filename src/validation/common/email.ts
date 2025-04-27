import { z } from 'zod';

import I18n from '@/i18n';

export const email = z
  .string()
  .max(256, {
    message: I18n.t('validation:tooLong', {
      field: I18n.t('login:form.email'),
    }),
  })
  .refine(
    val => {
      // used to prevent error on autofill and no options was selected
      if (val.length === 0) {
        return true;
      }
      return z.string().email().safeParse(val).success;
    },
    {
      message: I18n.t('validation:email'),
    },
  );
