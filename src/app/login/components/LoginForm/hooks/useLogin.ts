import { useCallback } from 'react';

import { signInWithEmailAndPassword } from '@firebase/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { type SubmitHandler, useForm } from 'react-hook-form';

import { auth } from '@/lib/firebaseDb';
import {
  type FormSchemaType,
  LoginFormInputSchema,
} from '@/validation/forms/login';

const useLoginForm = () => {
  const form = useForm<FormSchemaType>({
    resolver: zodResolver(LoginFormInputSchema),
    values: {
      login: '',
      password: '',
    },
    mode: 'onBlur',
    criteriaMode: 'firstError',
  });

  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting, isValid, errors },
  } = form;

  const handleLogin: SubmitHandler<FormSchemaType> = useCallback(
    async formData => {
      try {
        await signInWithEmailAndPassword(
          auth,
          formData.login,
          formData.password,
        );

        alert('Logged in!');
      } catch (err) {
        console.error(err);
      }
    },
    [],
  );

  const submitHandler = handleSubmit(handleLogin);

  const isFieldDisabled = isSubmitting;

  const isSubmitDisabled = !isDirty || isSubmitting || !isValid;

  return {
    submitHandler,
    isSubmitDisabled,
    control,
    isFieldDisabled,
    errors,
    form,
  };
};

export default useLoginForm;
