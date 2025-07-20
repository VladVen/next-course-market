import { stripePromise } from '@/lib/stripe';

import apiClient from './apiClient';

import type Stripe from 'stripe';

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
