import { useQuery } from '@tanstack/react-query';

import api from '@/actions';
import { LIBRARY_QUERY_KEYS } from '@/queries/constants';
import type { CoursesType } from '@/types';

interface LibraryResponse {
  success: boolean;
  courses: CoursesType[];
  error?: string;
}

export default function useGetLibrary() {
  return useQuery<LibraryResponse>({
    queryKey: [LIBRARY_QUERY_KEYS.LIBRARY_LIST],
    queryFn: () => api.library.getLibrary(),
  });
}
