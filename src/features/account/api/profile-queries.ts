import { queryOptions, useQuery } from '@tanstack/react-query';

import { profileService } from './profile-service';

export const profileKeys = {
  all: ['profile'] as const,
  me: () => [...profileKeys.all, 'me'] as const,
};

export const profileQueryOptions = () =>
  queryOptions({
    queryKey: profileKeys.me(),
    queryFn: profileService.getProfile,
    staleTime: 5 * 60_000,
  });

export function useProfile() {
  return useQuery(profileQueryOptions());
}
