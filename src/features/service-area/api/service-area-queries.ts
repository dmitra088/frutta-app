import { useQuery } from '@tanstack/react-query';

import { serviceAreaService } from './service-area-service';

export const serviceAreaKeys = {
  all: ['service-area'] as const,
  status: () => [...serviceAreaKeys.all, 'status'] as const,
};

export function useServiceability() {
  return useQuery({
    queryKey: serviceAreaKeys.status(),
    queryFn: serviceAreaService.getServiceability,
    staleTime: 10 * 60_000,
  });
}
