import { toast } from 'sonner';

import I18n from '@/i18n';
import { parseErrors } from '@/lib/parseErrors';
import type { QueryError } from '@/types';

export const handleNetworkError = (error: QueryError) => {
  const title = I18n.t('errors:error');
  let description = I18n.t('errors:error.unknown');

  const parsedError = parseErrors(error);

  if (parsedError) {
    description = I18n.t(`errors:${parsedError}`);
  }

  toast.error(title, { description });
};
