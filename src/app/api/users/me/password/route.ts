import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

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

    // Get the user ID from the session
    const userId = session.user.id;

    // Parse the request body
    const body = await request.json();
    const { currentPassword, newPassword } = body;

    // Find the user
    const user = await User.findById(userId).select('+_hash +_salt');

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'error.user.not.found' },
        { status: 404 },
      );
    }

    // Verify the current password
    const passwordMatch = await bcrypt.compare(currentPassword, user._hash);

    if (!passwordMatch) {
      return NextResponse.json(
        { success: false, error: 'error.validation.password.nonEquals' },
        { status: 400 },
      );
    }

    // Generate new salt and hash
    const _salt = await bcrypt.genSalt(10);
    const _hash = await bcrypt.hash(newPassword, _salt);

    // Update user's password
    user._salt = _salt;
    user._hash = _hash;

    // Save the updated user
    await user.save();

    return NextResponse.json({ success: true }, { status: 200 });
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
