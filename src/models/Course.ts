import mongoose, { Schema, model } from 'mongoose';

export interface CourseDocument {
  _id: string;
  name: string;
  description?: string;
  previewImg?: string;
  materials?: string;
  price: number;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<CourseDocument>(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    materials: {
      type: String,
      required: false,
    },
    previewImg: {
      type: String,
      required: false,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Course =
  mongoose.models?.Course || model<CourseDocument>('Course', CourseSchema);
export default Course;
