import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET() {
  await connectDB();

  try {
    // Get the current user from the session
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'error.unauthorized' },
        { status: 401 },
      );
    }

    // Check if the user is trying to access their own profile and if they are not admin
    if (!session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'error.forbidden' },
        { status: 403 },
      );
    }

    // Find the user
    const user = await User.findById(session.user.id);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'error.user.not.found' },
        { status: 404 },
      );
    }

    // Extract user profile data
    const userProfile = {
      _id: user._id,
      email: user.email,
      name: user.name,
    };

    return NextResponse.json(userProfile, { status: 200 });
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
  } catch (error: never) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'error.server.failure',
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  await connectDB();

  try {
    // Get the current user from the session
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'error.unauthorized' },
        { status: 401 },
      );
    }

    // Get the user ID from the params
    const userId = session.user.id;

    // Parse the request body
    const body = await request.json();
    const { name, email } = body;

    // Find the user
    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'error.user.not.found' },
        { status: 404 },
      );
    }

    // Update user fields
    if (name) {
      user.name = name;
    }
    if (email) {
      user.email = email;
    }

    // Save the updated user
    await user.save();

    return NextResponse.json(true, { status: 200 });
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
  } catch (error: never) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'error.server.failure',
      },
      { status: 500 },
    );
  }
}
