import mongoose, { Schema, model } from 'mongoose';

import type { VideoType } from '@/models/Video';

export interface CourseDocument {
  _id: string;
  name: string;
  description?: string;
  previewImg?: string;
  videos: VideoType[];
  owner: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<CourseDocument>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    description: {
      type: String,
      required: false,
    },
    previewImg: {
      type: String,
      required: false,
    },
    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Video',
        required: true,
      },
    ],
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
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
