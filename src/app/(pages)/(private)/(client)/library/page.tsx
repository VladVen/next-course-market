'use client';
import { memo } from 'react';

import { useTranslation } from 'react-i18next';

import CourseCard from '@/components/CourseCard';
import PageContainer from '@/components/ui/page-container';

import useGetLibrary from '@/queries/library/useGetLibrary';

const Library = () => {
  const { t } = useTranslation('courses');
  const { data, isLoading } = useGetLibrary();

  const courses = data?.courses || [];
  const hasNoCourses = !isLoading && courses.length === 0;

  return (
    <PageContainer
      isLoading={isLoading}
      header={{
        title: t('library.title'),
        description: hasNoCourses ? t('library.empty') : undefined,
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map(course => (
          <CourseCard key={course._id} course={course} isLibrary />
        ))}
      </div>
    </PageContainer>
  );
};

export default memo(Library);
