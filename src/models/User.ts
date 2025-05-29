import mongoose, { Schema, model } from 'mongoose';

import { USER_TYPES } from '@/types';

export interface UserDocument {
  _id: string;
  uuid: string;
  email: string;
  password?: string;
  name: string;
  phone?: string;
  role: USER_TYPES;
  image?: string;
  _salt?: string;
  _hash?: string;
  profile?: {
    firstName?: string;
    lastName?: string;
  };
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
    phone: {
      type: String,
      required: false,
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
      enum: [
        USER_TYPES.USER,
        USER_TYPES.CREATOR,
        USER_TYPES.MANAGER,
        USER_TYPES.ADMIN,
      ],
      default: USER_TYPES.USER,
      required: true,
    },
    profile: {
      type: {
        firstName: String,
        lastName: String,
      },
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.models?.User || model<UserDocument>('User', UserSchema);
export default User;
