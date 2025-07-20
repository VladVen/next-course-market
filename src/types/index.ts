import type { AxiosError } from 'axios';

export enum USER_TYPES {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export type QueryError = AxiosError<{ error: string }> | null;

export type CoursesType = {
  _id: string;
  name: string;
  description: string;
  previewImg: string;
  price: number;
  materials: string;
  createdAt: string;
  updatedAt: string;
};

export enum CurrencyEnum {
  USD = 'USD',
}

export type CreateCourseType = {
  name: string;
  description: string;
  price: number;
  previewImg: string;
  materials: string;
};
