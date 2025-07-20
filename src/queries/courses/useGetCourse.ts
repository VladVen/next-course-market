import { useQuery } from '@tanstack/react-query';

import api from '@/actions';
import { COURSES_QUERY_KEYS } from '@/queries/constants';
import type { CoursesType, QueryError } from '@/types';

const useGetCourse = (id: string) => {
  const getCourse = useQuery<unknown, QueryError, CoursesType>({
    queryKey: [COURSES_QUERY_KEYS.COURSES_BY_UUID, id],
    queryFn: () => api.courses.getCourse(id),
  });

  return getCourse;
};

export default useGetCourse;
