import { useCallback } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { type SubmitHandler, useForm } from 'react-hook-form';

import {
  type FormSchemaType,
  LoginFormInputSchema,
} from '@/validation/forms/login';

const useLoginForm = () => {
  const router = useRouter();

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(LoginFormInputSchema),
    values: {
      email: '',
      password: '',
    },
    mode: 'all',
    criteriaMode: 'firstError',
  });

  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting, isValid, errors },
    setError,
  } = form;

  const handleLogin: SubmitHandler<FormSchemaType> = useCallback(
    async formData => {
      try {
        const res = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false,
        });
        if (res?.error) {
          setError('root', { message: res.error as string });
        }
        if (res?.ok) {
          return router.push('/');
        }
      } catch (err) {
        console.error('Login error:', err);
        setError('root', {
          type: 'manual',
          message: err instanceof Error ? err.message : 'Login failed',
        });
      }
    },
    [router, setError],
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
