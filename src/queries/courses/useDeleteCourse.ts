import { useMutation, useQueryClient } from '@tanstack/react-query';

import api from '@/actions';
import { COURSES_QUERY_KEYS } from '@/queries/constants';
import type { QueryError } from '@/types';

const useDeleteCourse = (id?: string) => {
  const queryClient = useQueryClient();

  const deleteCourse = useMutation<void, QueryError, void>({
    mutationFn: () => api.courses.deleteCourse(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [COURSES_QUERY_KEYS.COURSES_LIST],
      });
    },
  });

  return deleteCourse;
};

export default useDeleteCourse;
