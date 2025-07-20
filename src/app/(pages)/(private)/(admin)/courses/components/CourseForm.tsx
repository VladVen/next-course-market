'use client';
import { memo, useCallback } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import FormInput from '@/components/FormFields/FormInput';
import FormTextArea from '@/components/FormFields/FormTextArea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, Form } from '@/components/ui/form';
import PageContainer from '@/components/ui/page-container';

import { fileToBase64 } from '@/lib/fileToBase64';
import useCreateCourse from '@/queries/courses/useCreateCourse';
import useDeleteCourse from '@/queries/courses/useDeleteCourse';
import useUpdateCourse from '@/queries/courses/useUpdateCourse';
import type { CoursesType } from '@/types';
import {
  CreateCourseInputSchema,
  type FormSchemaType,
} from '@/validation/forms/createCourse';

import PreviewEditForm from './PreviewEditForm';

type Props = {
  course?: CoursesType;
  isLoading?: boolean;
};

const CourseForm = (props: Props) => {
  const { course, isLoading } = props;
  const { t } = useTranslation('courses');

  const router = useRouter();

  const { mutateAsync: createCourse } = useCreateCourse();
  const { mutateAsync: updateCourse } = useUpdateCourse(course?._id);
  const { mutateAsync: deleteItem } = useDeleteCourse(course?._id);

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(CreateCourseInputSchema(!!course?._id)),
    values: {
      name: course?.name || '',
      price: course?.price || 0,
      description: course?.description || '',
      previewImg: course?.previewImg || '',
      materials: course?.materials || '',
    },
    mode: 'all',
    criteriaMode: 'firstError',
  });

  const onSubmit = form.handleSubmit(
    async ({ name, previewImg, description, materials, price }) => {
      try {
        const processedPreviewImg = !course?._id
          ? await fileToBase64(previewImg)
          : '';

        if (course?._id) {
          // Update existing course
          await updateCourse({
            name,
            price,
            description,
            materials,
          });
        } else {
          // Create new course
          await createCourse({
            name,
            price,
            description,
            previewImg: processedPreviewImg,
            materials,
          });

          router.push('/market');
        }
      } catch {
        // do nothing
      }
    },
  );

  const onDelete = useCallback(async () => {
    try {
      await deleteItem();
      router.push('/market');
    } catch {
      // do nothing
    }
  }, [deleteItem, router]);

  const {
    control,
    formState: { isSubmitting, isValid, isDirty },
  } = form;

  const isFieldDisabled = isSubmitting;
  const isSubmitDisabled = isSubmitting || !isValid || !isDirty;

  return (
    <PageContainer
      isLoading={isLoading}
      header={{
        title: t(course?._id ? 'edit.title' : 'create.title'),
        actions: course?._id && (
          <Button onClick={onDelete} variant="destructive" disabled={isLoading}>
            {t('delete')}
          </Button>
        ),
      }}
    >
      <Card>
        <CardHeader className="flex justify-between items-center">
          <CardTitle>
            {t(course?._id ? 'edit.title' : 'create.title')}
          </CardTitle>
          <Button onClick={onSubmit} disabled={isSubmitDisabled}>
            {t('submit')}
          </Button>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <FormField
                control={control}
                name="name"
                render={({ field }) => (
                  <FormInput
                    label={t('create.form.name.label')}
                    {...field}
                    placeholder={t('create.form.name.placeholder')}
                    disabled={isFieldDisabled}
                  />
                )}
              />

              <FormField
                control={control}
                name="description"
                render={({ field }) => (
                  <FormInput
                    label={t('create.form.description.label')}
                    {...field}
                    placeholder={t('create.form.description.placeholder')}
                    disabled={isFieldDisabled}
                  />
                )}
              />

              <FormField
                control={control}
                name="price"
                render={({ field }) => (
                  <FormInput
                    label={t('create.form.price.label')}
                    {...field}
                    type="number"
                    step="1"
                    min={0}
                    placeholder={t('create.form.price.placeholder')}
                    disabled={isFieldDisabled}
                  />
                )}
              />

              {!course?._id && (
                <FormField
                  control={control}
                  name="previewImg"
                  render={({ field }) => (
                    <FormInput
                      label={t('create.form.preview.label')}
                      {...field}
                      type="file"
                      placeholder={t('create.form.preview.placeholder')}
                      disabled={isFieldDisabled}
                    />
                  )}
                />
              )}

              <FormField
                control={control}
                name="materials"
                render={({ field }) => (
                  <FormTextArea
                    rows={20}
                    label={t('create.form.materials.label')}
                    {...field}
                    placeholder={t('create.form.materials.placeholder')}
                    disabled={isFieldDisabled}
                  />
                )}
              />
            </form>
          </Form>
        </CardContent>
      </Card>

      {!!course?._id && <PreviewEditForm course={course} />}
    </PageContainer>
  );
};

export default memo(CourseForm);
