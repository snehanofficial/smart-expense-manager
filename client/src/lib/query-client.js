import { QueryClient } from '@tanstack/react-query';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Local-first architecture: always run queryFn so IndexedDB reads work offline.
        networkMode: 'always',
        staleTime: 30 * 1000,
        gcTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry(failureCount, error) {
          if (error?.status === 401 || error?.status === 403 || error?.status === 404) {
            return false;
          }
          return failureCount < 1;
        },
      },
      mutations: {
        // Local-first architecture: always run mutationFn so writes commit to IndexedDB + outbox offline.
        networkMode: 'always',
        retry: false,
      },
    },
  });
}

export const queryClient = createQueryClient();
