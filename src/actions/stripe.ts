import { loadStripe } from '@stripe/stripe-js';

import apiClient from './apiClient';

import type Stripe from 'stripe';

export const stripePromise = loadStripe(
  process.env.PUBLIC_STRIPE_PUBLISHABLE_KEY as string,
);

const stripeService = {
  createCheckOut: async (courseId: string): Promise<void> => {
    const stripe = await stripePromise;
    const { data } = await apiClient.post<Stripe.Checkout.Session>('/stripe', {
      courseId,
    });
    await stripe?.redirectToCheckout({ sessionId: data.id });
  },
};

export default stripeService;
