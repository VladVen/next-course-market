'use client';
import { memo, useState } from 'react';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import FormInput from '@/components/FormFields/FormInput';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { FormField, Form } from '@/components/ui/form';

import { fileToBase64 } from '@/lib/fileToBase64';
import useUpdateCourse from '@/queries/courses/useUpdateCourse';
import type { CoursesType } from '@/types';
import {
  EditCoursePreviewInputSchema,
  type FormSchemaType,
} from '@/validation/forms/editCoursePreview';

type Props = {
  course?: CoursesType;
  isLoading?: boolean;
};

const PreviewEditForm = (props: Props) => {
  const { course } = props;
  const { t } = useTranslation('courses');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { mutateAsync: updateCourse } = useUpdateCourse(course?._id);

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(EditCoursePreviewInputSchema),
    values: {
      previewImg: course?.previewImg || '',
    },
    mode: 'all',
    criteriaMode: 'firstError',
  });

  const onSubmit = form.handleSubmit(async ({ previewImg }) => {
    try {
      const processedPreviewImg = !course?._id
        ? await fileToBase64(previewImg)
        : '';

      await updateCourse({
        previewImg: processedPreviewImg,
      });
    } catch (error) {
      console.error('Submission error:', error);
    }
  });

  const {
    control,
    formState: { isSubmitting, isValid, isDirty },
  } = form;

  const isFieldDisabled = isSubmitting;
  const isSubmitDisabled = isSubmitting || !isValid || !isDirty;

  return (
    <Card>
      <CardHeader className="flex justify-between items-center">
        <CardTitle>{t('edit.preview')}</CardTitle>
        <Button
          onClick={onSubmit}
          disabled={isSubmitDisabled}
          className="w-fit"
        >
          {t('submit')}
        </Button>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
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

            {course?.previewImg && (
              <div>
                <div className="text-sm text-muted-foreground mb-2">
                  {t('edit.currentPreview')}
                </div>
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                  <DialogTrigger asChild>
                    <img
                      src={course.previewImg}
                      alt="previewImg"
                      className="w-[200px] cursor-pointer hover:opacity-90 transition-opacity rounded-md"
                    />
                  </DialogTrigger>
                  <DialogContent className="max-w-[90vw] max-h-[90vh] p-0">
                    <img
                      src={course.previewImg}
                      alt="previewImg"
                      className="w-full h-full object-contain"
                    />
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default memo(PreviewEditForm);
