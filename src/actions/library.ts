import type { CoursesType } from '@/types';

import apiClient from './apiClient';

interface LibraryResponse {
  success: boolean;
  courses: CoursesType[];
  error?: string;
}

const libraryService = {
  getLibrary: async (): Promise<LibraryResponse> => {
    const { data } = await apiClient.get<LibraryResponse>('/library');
    return data;
  },
};

export default libraryService;
