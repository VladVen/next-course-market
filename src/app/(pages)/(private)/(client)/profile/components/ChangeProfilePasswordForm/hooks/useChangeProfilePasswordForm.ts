import { useCallback, useMemo } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { parseErrors } from '@/lib/parseErrors';
import useChangePassword from '@/queries/users/useChangePassword';
import type { QueryError } from '@/types';
import {
  ChangePasswordInputSchema,
  type FormSchemaType,
} from '@/validation/forms/changePassword';

const useChangeProfilePasswordForm = () => {
  const { mutateAsync } = useChangePassword();
  const { t } = useTranslation();

  const initialValues = useMemo(
    () => ({
      currentPassword: '',
      newPassword: '',
    }),
    [],
  );

  const form = useForm({
    resolver: zodResolver(ChangePasswordInputSchema),
    values: initialValues,
    mode: 'onChange',
    criteriaMode: 'firstError',
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting, isValid },
    setError,
  } = form;

  const onSubmit: SubmitHandler<FormSchemaType> = async values => {
    try {
      await mutateAsync(values);

      toast.success(t('clients:notifications.passwordUpdate.success'));

      reset(initialValues);
    } catch (error) {
      const parsedError = parseErrors(error as QueryError);

      if (parsedError === 'error.validation.password.nonEquals') {
        setError('currentPassword', { message: t(`errors:${parsedError}`) });
      }
    }
  };

  const onReset = useCallback(
    () => reset(initialValues),
    [initialValues, reset],
  );

  const submitHandler = handleSubmit(onSubmit);

  const isSubmitDisabled = !isDirty || isSubmitting || !isValid;
  const isResetDisabled = !isDirty || isSubmitting;

  return {
    form,
    control,
    submitHandler,
    isSubmitDisabled,
    isSubmitting,
    isResetDisabled,
    onReset,
  };
};

export default useChangeProfilePasswordForm;
