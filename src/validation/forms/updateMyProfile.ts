import { z } from 'zod';

import { firstName } from '@/validation/common/firstName';

import { email } from '../common/email';

export const UpdateMyProfileInputSchema = z
  .object({
    name: firstName('clients:form.name'),
    email: email,
  })
  .required();

export type FormSchemaType = z.infer<typeof UpdateMyProfileInputSchema>;
