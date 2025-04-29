import bcrypt from 'bcryptjs';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';

import { ApiError, handleApiError } from '@/lib/api-response';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const validatedData = loginSchema.parse(body);

    // Find user by email
    const user = await User.findOne({ email: validatedData.email });
    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(
      validatedData.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user.toObject();

    return NextResponse.json({
      success: true,
      data: userWithoutPassword,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation error',
          errors: error.errors,
        },
        { status: 400 },
      );
    }

    const { statusCode, body } = handleApiError(error);
    return NextResponse.json(JSON.parse(body), { status: statusCode });
  }
}
