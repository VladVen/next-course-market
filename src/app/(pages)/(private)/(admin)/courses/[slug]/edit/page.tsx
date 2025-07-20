'use client';
import { memo, use, useEffect } from 'react';

import { notFound } from 'next/navigation';

import { parseErrors } from '@/lib/parseErrors';
import useGetCourse from '@/queries/courses/useGetCourse';

import CourseForm from '../../components/CourseForm';

const EditCourse = ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = use(params);

  const { data, isLoading, error } = useGetCourse(slug);

  useEffect(() => {
    const parsedError = parseErrors(error);
    if (
      parsedError === 'error.course.not.found' ||
      parsedError === 'error.server.failure' ||
      !slug
    ) {
      notFound();
    }
  }, [error, slug]);

  return <CourseForm course={data} isLoading={isLoading} />;
};

export default memo(EditCourse);
