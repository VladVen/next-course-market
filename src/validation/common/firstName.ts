import { z } from 'zod';

import { NAME_TEMPLATE } from '@/constants';
import I18n from '@/i18n';
import { getFieldLabel } from '@/validation/utils';

export const firstName = (label: string) =>
  z
    .string()
    .min(3, {
      message: I18n.t('validation:minLength', {
        field: getFieldLabel(label),
        minLength: 3,
      }),
    })
    .max(256, {
      message: I18n.t('validation:tooLong', {
        field: getFieldLabel(label),
      }),
    })
    .regex(NAME_TEMPLATE, {
      message: I18n.t('validation:onlyLetters'),
    });
