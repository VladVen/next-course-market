import { useMutation, useQueryClient } from '@tanstack/react-query';

import api from '@/actions';
import { COURSES_QUERY_KEYS } from '@/queries/constants';
import type { CreateCourseType } from '@/types';

const useCreateCourse = () => {
  const queryClient = useQueryClient();

  const createCourse = useMutation({
    mutationFn: (data: CreateCourseType) => api.courses.createCourse(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [COURSES_QUERY_KEYS.COURSES_LIST],
      });
    },
  });

  return createCourse;
};

export default useCreateCourse;
