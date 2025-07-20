'use client';

import axios from 'axios';

import { handleNetworkError } from '@/lib/handleError';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Add request retry functionality
apiClient.interceptors.response.use(
  response => response,
  async error => {
    const config = error.config;

    // Set max retries to 2
    config.retryCount = config.retryCount || 0;
    const MAX_RETRIES = 2;

    if (config.retryCount < MAX_RETRIES) {
      config.retryCount += 1;

      // Create a new promise to handle the retry
      return new Promise(resolve => {
        setTimeout(() => {
          resolve(apiClient(config));
        }, 1000); // Wait 1 second before retrying
      });
    }

    // If max retries reached or not a network error, handle the error
    handleNetworkError(error);

    return Promise.reject(error);
  },
);

export default apiClient;
