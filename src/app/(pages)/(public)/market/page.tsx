'use client';
import { memo } from 'react';

import CourseCard from '@/components/CourseCard';
import { Spinner } from '@/components/ui/spinner';

import useGetCoursesList from '@/queries/courses/useGetCoursesList';

const Market = () => {
  const { data: courses, isLoading } = useGetCoursesList();

  if (isLoading) {
    return <Spinner size="large" />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
      {courses?.map(course => <CourseCard course={course} key={course._id} />)}
    </div>
  );
};

export default memo(Market);
