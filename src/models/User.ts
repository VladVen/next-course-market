import mongoose, { Schema, model } from 'mongoose';

import { USER_TYPES } from '@/types';

export interface UserDocument {
  _id: string;
  uuid: string;
  email: string;
  password?: string;
  name: string;
  role: USER_TYPES;
  image?: string;
  _salt?: string;
  _hash?: string;
  library?: string[]; // Array of course IDs
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<UserDocument>(
  {
    email: {
      type: String,
      unique: true,
      required: [true, 'Email is required'],
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Email is invalid',
      ],
    },
    password: {
      type: String,
      required: false,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    image: {
      type: String,
      required: false,
    },
    _salt: {
      type: String,
      required: false,
    },
    _hash: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      enum: [USER_TYPES.USER, USER_TYPES.ADMIN],
      default: USER_TYPES.USER,
      required: true,
    },
    library: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Course',
        },
      ],
      default: [],
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.models?.User || model<UserDocument>('User', UserSchema);
export default User;
