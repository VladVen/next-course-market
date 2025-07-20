import type { QueryError } from '@/types';

export const parseErrors = (error: QueryError) => error?.response?.data?.error;
