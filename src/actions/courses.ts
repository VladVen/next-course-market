import type { CoursesType, CreateCourseType } from '@/types';

import apiClient from './apiClient';

const coursesService = {
  getAllCourses: async (): Promise<CoursesType[]> => {
    const response = await apiClient.get<CoursesType[]>(`/courses`);
    return response.data;
  },

  getCourse: async (id: string): Promise<CoursesType> => {
    const response = await apiClient.get<CoursesType>(`/courses/${id}`);
    return response.data;
  },

  createCourse: async (data: CreateCourseType): Promise<boolean> => {
    const response = await apiClient.post<boolean>(`/courses`, data);
    return response.data;
  },

  updateCourse: async (
    data: Partial<CreateCourseType>,
    id?: string,
  ): Promise<boolean> => {
    const response = await apiClient.put<boolean>(`/courses`, { id, ...data });
    return response.data;
  },

  deleteCourse: async (id?: string) => {
    await apiClient.delete(`/courses/${id}`);
  },
};

export default coursesService;
