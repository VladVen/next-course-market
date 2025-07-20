'use server';
import { NextResponse, type NextRequest } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

import { checkAdminAuthorization } from '@/lib/auth-middleware';
import { connectDB } from '@/lib/mongodb';
import redisClient from '@/lib/redis';
import Course from '@/models/Course';

export async function GET() {
  await connectDB();
  try {
    const items = await Course.find({});
    const coursesWithImages = await Promise.all(
      items.map(async course => {
        const imgBase64 = course.previewImg
          ? await redisClient.get(course.previewImg)
          : null;

        // Create a new object without the materials field
        const courseObj = course.toObject();
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { materials, ...courseWithoutMaterials } = courseObj;

        return {
          ...courseWithoutMaterials,
          previewImg: imgBase64,
        };
      }),
    );
    return NextResponse.json(coursesWithImages);
  } catch {
    return NextResponse.json(
      { success: false, error: 'error.server.failure' },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  await connectDB();

  // Check if user is authenticated and has admin role
  const authError = await checkAdminAuthorization(req);

  if (authError) {
    return authError;
  }

  try {
    const body = await req.json();
    const { name, description, previewImg, materials, price } = body;

    let previewImgKey;
    let parsedPrice;

    if (previewImg) {
      previewImgKey = `course:preview:${uuidv4()}`;
      await redisClient.set(previewImgKey, previewImg);
    }

    if (price > 0) {
      const roundedString = price.toFixed(2);
      const roundedNum = parseFloat(roundedString);
      parsedPrice = roundedNum;
    } else {
      return NextResponse.json(
        { success: false, error: 'error.price.not.positive' },
        { status: 400 },
      );
    }

    await Course.create({
      name,
      description,
      materials,
      price: parsedPrice,
      previewImg: previewImgKey,
    });

    return NextResponse.json(true, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'error.server.failure' },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  await connectDB();

  // Check if user is authenticated and has admin role
  const authError = await checkAdminAuthorization(req);

  if (authError) {
    return authError;
  }

  try {
    const body = await req.json();
    const { id, name, description, previewImg, materials, price } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'error.id.required' },
        { status: 400 },
      );
    }

    // Find the course by ID
    const course = await Course.findById(id);

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'error.course.not.found' },
        { status: 404 },
      );
    }

    // Update fields
    if (name) {
      course.name = name;
    }

    if (price > 0) {
      const roundedString = price.toFixed(2);
      const roundedNum = parseFloat(roundedString);
      course.price = roundedNum;
    } else {
      return NextResponse.json(
        { success: false, error: 'error.price.not.positive' },
        { status: 400 },
      );
    }

    if (materials) {
      course.materials = materials;
    }

    if (description !== undefined) {
      course.description = description;
    }

    // Handle image update
    if (previewImg) {
      // If the course already has an image, delete it from Redis
      if (course.previewImg) {
        await redisClient.del(course.previewImg);
      }

      // Store the new image in Redis
      const previewImgKey = `course:preview:${uuidv4()}`;
      await redisClient.set(previewImgKey, previewImg);
      course.previewImg = previewImgKey;
    }

    // Save the updated course
    await course.save();

    return NextResponse.json(true, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'error.server.failure' },
      { status: 500 },
    );
  }
}
