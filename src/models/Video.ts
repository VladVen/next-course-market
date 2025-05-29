import mongoose, { Schema, model } from 'mongoose';

export interface VideoType {
  _id: string;
  name: string;
  src: string;
  description?: string;
  order: number;
  parentId: string;
  createdAt: Date;
  updatedAt: Date;
}

const VideoSchema = new Schema<VideoType>(
  {
    name: {
      type: String,
      unique: true,
      required: [true, 'Name is required'],
    },
    src: {
      type: String,
      unique: true,
      required: [true, 'Src is required'],
    },
    description: {
      type: String,
      required: false,
    },
    order: {
      type: Number,
      required: true,
    },
    parentId: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Video = mongoose.models?.Video || model<VideoType>('Video', VideoSchema);
export default Video;
