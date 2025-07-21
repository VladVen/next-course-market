import { memo } from 'react';

import { useTranslation } from 'react-i18next';

import InputField from '@/components/FormFields/FormInput';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormField } from '@/components/ui/form';

import type { MyAccountType } from '@/types';

import useClientsForm from './hooks/useClientsForm';

type Props = {
  profile: MyAccountType;
};

const ClientsForm = (props: Props) => {
  const { profile } = props;

  const {
    control,
    isSubmitDisabled,
    submitHandler,
    form,
    isSubmitting,
    isResetDisabled,
    onReset,
  } = useClientsForm(profile);

  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('clients:profileInfo')}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={submitHandler}>
            <div
              className={
                'grid grid-cols-[1fr] sm:grid-cols-[25%_25%_1fr] gap-5 items-start'
              }
            >
              <FormField
                control={control}
                render={({ field }) => (
                  <InputField
                    label={t('clients:form.name.label')}
                    {...field}
                    placeholder={t('clients:form.name.placeholder')}
                    disabled={isSubmitting}
                  />
                )}
                name="name"
              />

              <FormField
                control={control}
                render={({ field }) => (
                  <InputField
                    wrapperClassName="w-full"
                    label={t('clients:form.email.label')}
                    {...field}
                    placeholder={t('clients:form.email.placeholder')}
                  />
                )}
                name="email"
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

export default memo(ClientsForm);
