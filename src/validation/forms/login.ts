import { z } from 'zod';

import { email } from '@/validation/common/email';
import { password } from '@/validation/common/password';

export const LoginFormInputSchema = z
  .object({
    email: email,
    password,
  })
  .required();

export type FormSchemaType = z.infer<typeof LoginFormInputSchema>;
