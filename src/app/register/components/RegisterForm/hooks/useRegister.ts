import { useCallback } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { type SubmitHandler, useForm } from 'react-hook-form';

import { register } from '@/actions/register';
import {
  type FormSchemaType,
  RegisterFormInputSchema,
} from '@/validation/forms/register';

const useRegister = () => {
  const router = useRouter();

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(RegisterFormInputSchema),
    values: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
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

  const handleRegister: SubmitHandler<FormSchemaType> = useCallback(
    async formData => {
      try {
        const res = await register({
          name: formData.fullName,
          email: formData.email,
          password: formData.password,
        });

        if (res?.error) {
          setError('root', { message: res.error as string });
          return;
        }

        // Registration successful
        router.push('/login');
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

  const submitHandler = handleSubmit(handleRegister);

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

export default useRegister;
