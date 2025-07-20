import { z } from 'zod';

const MAX_FILE_SIZE = 5000000;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

export const CreateCourseInputSchema = (isEdit: boolean = false) =>
  z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().min(1, 'Description is required'),
    materials: z.string().min(1, 'Materials are required'),
    price: z.number().min(1, 'Price is required'),
    previewImg: isEdit
      ? z.any().optional()
      : z
          .any()
          .refine(file => {
            if (!file) {
              return false;
            }
            return file?.size <= MAX_FILE_SIZE;
          }, `Max image size is 5MB.`)
          .refine(file => {
            if (!file) {
              return false;
            }
            return ACCEPTED_IMAGE_TYPES.includes(file?.type);
          }, 'Only .jpg, .jpeg, .png and .webp formats are supported.'),
  });

export type FormSchemaType = z.infer<
  ReturnType<typeof CreateCourseInputSchema>
>;
