import { useCallback } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import useUpdateMtProfile from '@/queries/users/useUpdateMyProfile';
import type { MyAccountType } from '@/types';
import {
  UpdateMyProfileInputSchema,
  type FormSchemaType,
} from '@/validation/forms/updateMyProfile';

const useClientsForm = (profile: MyAccountType) => {
  const { name, email } = profile;

  const { t } = useTranslation();

  const { mutateAsync } = useUpdateMtProfile();

  const form = useForm({
    resolver: zodResolver(UpdateMyProfileInputSchema),
    values: { name, email },
    mode: 'onChange',
    criteriaMode: 'firstError',
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty, isSubmitting, isValid },
  } = form;

  const onSubmit: SubmitHandler<FormSchemaType> = async values => {
    try {
      await mutateAsync(values);

      toast.success(t('clients:notifications.clientUpdate.success'));
    } catch {
      toast.error(t('clients:notifications.error'));
    }
  };

  const onReset = useCallback(() => reset(profile), [profile, reset]);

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

export default useClientsForm;
