'use client';

import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useTranslation } from 'react-i18next';

import ErrorMessage from '@/components/ErrorMessage';
import FormInput from '@/components/FormFields/FormInput';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormField } from '@/components/ui/form';
import { Label } from '@/components/ui/label';

import useLoginForm from '@/app/login/components/LoginForm/hooks/useLogin';

function LoginForm() {
  const { t } = useTranslation('login');

  const {
    form,
    isSubmitDisabled,
    errors,
    isFieldDisabled,
    submitHandler,
    control,
  } = useLoginForm();

  return (
    <div className={'flex flex-col gap-6'}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{t('login.title')}</CardTitle>

          <CardDescription>{t('login.description')}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-6">
            <div className="flex flex-col gap-4">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => signIn('google')}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <path
                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    fill="currentColor"
                  />
                </svg>

                {t('common.loginWithGoogle')}
              </Button>
            </div>
            <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
              <span className="bg-card text-muted-foreground relative z-10 px-2">
                {t('common.orContinueWith')}
              </span>
            </div>

            <Form {...form}>
              <form className="grid gap-6" onSubmit={submitHandler}>
                <FormField
                  control={control}
                  name="email"
                  render={({ field }) => (
                    <FormInput
                      label={t('form.email.label')}
                      {...field}
                      type="email"
                      placeholder={t('form.email.placeholder')}
                      disabled={isFieldDisabled}
                    />
                  )}
                />

                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">{t('form.password.label')}</Label>

                    {/*<Link*/}
                    {/*  href="/"*/}
                    {/*  className="ml-auto text-sm underline-offset-4 hover:underline"*/}
                    {/*>*/}
                    {/*  {t('common.forgotPassword')}*/}
                    {/*</Link>*/}
                  </div>

                  <FormField
                    control={control}
                    name="password"
                    render={({ field }) => (
                      <FormInput
                        {...field}
                        type="password"
                        id="password"
                        isPassword
                        placeholder={t('form.password.placeholder')}
                        disabled={isFieldDisabled}
                      />
                    )}
                  />

                  <ErrorMessage error={errors.root?.message} />
                </div>

                <Button
                  type="button"
                  onClick={submitHandler}
                  className="w-full"
                  disabled={isSubmitDisabled}
                >
                  {t('common.login')}
                </Button>
              </form>
            </Form>

            <div className="text-center text-sm">
              {t('common.noAccount')}{' '}
              <Link href="/register" className="underline underline-offset-4">
                {t('common.signUp')}
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export { LoginForm };
