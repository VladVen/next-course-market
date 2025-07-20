import { NextResponse, type NextRequest } from 'next/server';
import Stripe from 'stripe';

import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2025-06-30.basil',
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET as string;

export async function POST(req: NextRequest) {
  await connectDB();

  try {
    const body = await req.text();
    const sig = req.headers.get('stripe-signature') as string;
    let event;

    try {
      event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
    } catch (err: never) {
      return NextResponse.json(
        { error: `Webhook Error: ${err.message}` },
        { status: 400 },
      );
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        // Handle successful payment
        const session = event.data.object as Stripe.Checkout.Session;

        // Extract user ID and course ID from metadata
        const userId = session.metadata?.userId;
        const courseId = session.metadata?.courseId;

        if (userId && courseId) {
          try {
            // Add course to user's library
            await User.findByIdAndUpdate(
              userId,
              { $addToSet: { library: courseId } }, // $addToSet ensures no duplicates
              { new: true },
            );
          } catch (error) {
            console.error('Error updating user library:', error);
          }
        } else {
          console.error('Missing userId or courseId in session metadata');
        }
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: 'error.server.failure' },
      { status: 500 },
    );
  }
}
