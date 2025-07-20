import { loadStripe } from '@stripe/stripe-js';

export const stripePromise = loadStripe(
  process.env.PUBLIC_STRIPE_PUBLISHABLE_KEY as string,
);
