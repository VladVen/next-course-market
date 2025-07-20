import { useMutation } from '@tanstack/react-query';

import api from '@/actions';

export default function useCreateCheckout() {
  return useMutation({
    mutationFn: (courseId: string) => api.stripe.createCheckOut(courseId),
  });
}
