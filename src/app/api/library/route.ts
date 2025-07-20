import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import redisClient from '@/lib/redis';
import Course from '@/models/Course';
import User from '@/models/User';
import type { CoursesType } from '@/types';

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

    // Get the user ID from the session
    const userId = session.user.id;

    // Find the user and populate their library with course details
    const user = await User.findById(userId).populate({
      path: 'library',
      model: Course,
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'error.user.not.found' },
        { status: 404 },
      );
    }

    const coursesWithImages = await Promise.all(
      ((user.library || []) as CoursesType[]).map(
        async ({
          previewImg,
          name,
          description,
          materials,
          _id,
          price,
          updatedAt,
          createdAt,
        }) => {
          const imgBase64 = previewImg
            ? await redisClient.get(previewImg)
            : null;

          return {
            name,
            description,
            materials,
            _id,
            price,
            updatedAt,
            createdAt,
            previewImg: imgBase64,
          };
        },
      ),
    );

    return NextResponse.json(
      {
        success: true,
        courses: coursesWithImages || [],
      },
      { status: 200 },
    );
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
