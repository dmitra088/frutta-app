import { QueryClient } from '@tanstack/react-query';

import { ApiError } from '@/lib/api/api-error';

const MAX_QUERY_RETRIES = 2;

function shouldRetry(failureCount: number, error: unknown) {
  if (error instanceof ApiError && error.status < 500) {
    return false;
  }
  return failureCount < MAX_QUERY_RETRIES;
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: shouldRetry,
    },
    mutations: {
      retry: false,
    },
  },
});
