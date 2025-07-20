import { NextResponse, type NextRequest } from 'next/server';
import { getServerSession } from 'next-auth';
import Stripe from 'stripe';

import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Course from '@/models/Course';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2025-06-30.basil',
});

export async function POST(req: NextRequest) {
  await connectDB();

  try {
    // Get the course ID from the request body
    const { courseId } = await req.json();

    if (!courseId) {
      return NextResponse.json(
        { success: false, error: 'error.id.required' },
        { status: 400 },
      );
    }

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

    // Get the course details from the database
    const course = await Course.findById(courseId);

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'error.course.not.found' },
        { status: 404 },
      );
    }

    // Create a checkout session with metadata
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'] as const,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: course.name,
              description: course.description,
              images: [course.previewImg],
            },
            unit_amount: course.price * 100, // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${req.headers.get('origin')}/success`,
      cancel_url: `${req.headers.get('origin')}/market/${courseId}`,
      metadata: {
        userId: userId as string,
        courseId: courseId as string,
      },
    });

    return NextResponse.json({ id: checkoutSession.id }, { status: 200 });
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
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
