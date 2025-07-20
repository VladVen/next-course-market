import { useQuery } from '@tanstack/react-query';

import api from '@/actions';
import { COURSES_QUERY_KEYS } from '@/queries/constants';

const useGetCoursesList = () => {
  const getCoursesList = useQuery({
    queryKey: [COURSES_QUERY_KEYS.COURSES_LIST],
    queryFn: () => api.courses.getAllCourses(),
  });

  return getCoursesList;
};

export default useGetCoursesList;
