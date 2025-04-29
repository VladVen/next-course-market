import { useCallback } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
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
    setError,
  } = form;

  const handleLogin: SubmitHandler<FormSchemaType> = useCallback(
    async formData => {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: formData.login,
            password: formData.password,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Login failed');
        }

        // Store user data in localStorage or context as needed
        localStorage.setItem('user', JSON.stringify(data.data));

        // Redirect to dashboard or home page
        router.push('/');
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
