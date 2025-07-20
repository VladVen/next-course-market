'use server';
import { type NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { checkAdminAuthorization } from '@/lib/auth-middleware';
import { connectDB } from '@/lib/mongodb';
import redisClient from '@/lib/redis';
import Course from '@/models/Course';
import User from '@/models/User';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json(
      { success: false, error: 'error.id.required' },
      { status: 400 },
    );
  }

  await connectDB();

  try {
    const course = await Course.findById(id);

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'error.course.not.found' },
        { status: 404 },
      );
    }

    const imgBase64 = course.previewImg
      ? await redisClient.get(course.previewImg)
      : null;

    // Check if the user is authenticated and if the course is in their library
    const session = await getServerSession(authOptions);
    let includesMaterials = false;

    if (session?.user?.id) {
      const user = await User.findById(session.user.id);
      if (user && user.library && user.library.includes(id)) {
        includesMaterials = true;
      }
    }

    // Create the course object with or without materials
    const courseObj = course.toObject();
    let courseData;

    if (includesMaterials) {
      // Include materials if the course is in the user's library
      courseData = {
        ...courseObj,
        previewImg: imgBase64,
      };
    } else {
      // Exclude materials if the course is not in the user's library
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { materials, ...courseWithoutMaterials } = courseObj;
      courseData = {
        ...courseWithoutMaterials,
        previewImg: imgBase64,
      };
    }

    return NextResponse.json(courseData);
  } catch {
    return NextResponse.json(
      { success: false, error: 'error.server.failure' },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json(
      { success: false, error: 'error.id.required' },
      { status: 400 },
    );
  }

  // Check if user is authenticated and has admin role
  const authError = await checkAdminAuthorization(req);

  if (authError) {
    return authError;
  }

  await connectDB();

  try {
    const item = await Course.findByIdAndDelete(id, { new: true });

    await redisClient.del(item.previewImg);

    return NextResponse.json(true, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'error.server.failure' },
      { status: 500 },
    );
  }
}
