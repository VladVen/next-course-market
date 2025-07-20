import { useMutation, useQueryClient } from '@tanstack/react-query';

import api from '@/actions';
import { COURSES_QUERY_KEYS } from '@/queries/constants';
import type { CreateCourseType } from '@/types';

const useUpdateCourse = (id?: string) => {
  const queryClient = useQueryClient();

  const updateCourse = useMutation({
    mutationFn: (data: Partial<CreateCourseType>) =>
      api.courses.updateCourse(data, id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [COURSES_QUERY_KEYS.COURSES_LIST],
      });

      queryClient.invalidateQueries({
        queryKey: [COURSES_QUERY_KEYS.COURSES_BY_UUID, id],
      });
    },
  });

  return updateCourse;
};

export default useUpdateCourse;
