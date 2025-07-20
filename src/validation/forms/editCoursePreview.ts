import { z } from 'zod';

const MAX_FILE_SIZE = 5000000;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

export const EditCoursePreviewInputSchema = z
  .object({
    previewImg: z
      .any()
      .refine(file => {
        if (file) {
          return file?.size <= MAX_FILE_SIZE;
        }
        return true;
      }, `Max image size is 5MB.`)
      .refine(file => {
        if (file) {
          return ACCEPTED_IMAGE_TYPES.includes(file?.type);
        }
        return true;
      }, 'Only .jpg, .jpeg, .png and .webp formats are supported.'),
  })
  .required();

export type FormSchemaType = z.infer<typeof EditCoursePreviewInputSchema>;
