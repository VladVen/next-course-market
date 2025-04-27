import { z } from 'zod';

import { email } from '@/validation/common/email';

export const ResetPasswordInputSchema = z
  .object({
    email,
  })
  .required();

export type FormSchemaType = z.infer<typeof ResetPasswordInputSchema>;
