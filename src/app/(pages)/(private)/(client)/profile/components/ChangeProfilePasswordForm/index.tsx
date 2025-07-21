import { memo } from 'react';

import { useTranslation } from 'react-i18next';

import InputField from '@/components/FormFields/FormInput';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormField } from '@/components/ui/form';

import useChangeProfilePasswordForm from './hooks/useChangeProfilePasswordForm';

const ChangeProfilePasswordForm = () => {
  const {
    control,
    isSubmitDisabled,
    submitHandler,
    form,
    isSubmitting,
    isResetDisabled,
    onReset,
  } = useChangeProfilePasswordForm();

  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('clients:securitySettings')}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={submitHandler}>
            <div
              className={
                'grid sm:grid-cols-[1fr_1fr] grid-cols-[1fr] gap-5 items-start'
              }
            >
              <FormField
                control={control}
                render={({ field }) => (
                  <InputField
                    isPassword
                    label={t('clients:form.currentPassword.label')}
                    {...field}
                    placeholder={t('clients:form.currentPassword.placeholder')}
                    disabled={isSubmitting}
                  />
                )}
                name="currentPassword"
              />

              <FormField
                control={control}
                render={({ field }) => (
                  <InputField
                    isPassword
                    label={t('clients:form.newPassword.label')}
                    {...field}
                    placeholder={t('clients:form.newPassword.placeholder')}
                    disabled={isSubmitting}
                  />
                )}
                name="newPassword"
              />
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <Button
                variant="secondary"
                disabled={isResetDisabled}
                type="reset"
                onClick={onReset}
              >
                {t('reset')}
              </Button>

              <Button disabled={isSubmitDisabled} type="submit">
                {t('submit')}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default memo(ChangeProfilePasswordForm);
