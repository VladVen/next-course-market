'use server';
import bcrypt from 'bcryptjs';
import { v4 } from 'uuid';

import { connectDB } from '@/lib/mongodb';
import User, { type UserDocument } from '@/models/User';
import { USER_TYPES } from '@/types';

export const register = async (values: Partial<UserDocument>) => {
  const { email, password, name } = values;

  try {
    await connectDB();
    const userFound = await User.findOne({ email });
    if (userFound) {
      return {
        error: 'Email already exists!',
      };
    }

    // Generate salt and hash separately
    const _salt = await bcrypt.genSalt(10);
    const _hash = await bcrypt.hash(password as string, _salt);

    const user = new User({
      uuid: v4(),
      name,
      email,
      _salt,
      _hash,
      role: USER_TYPES.USER,
    });

    await user.save();

    return {
      success: true,
      message: 'User registered successfully',
      userId: user._id,
    };
  } catch (e) {
    console.log(e);
    return {
      error: 'Registration failed',
    };
  }
};
