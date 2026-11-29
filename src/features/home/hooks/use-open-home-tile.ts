import { useRouter } from 'expo-router';

import { useServiceability } from '@/features/service-area';

import type { HomeTile } from '../constants/home-tiles';

export function useOpenHomeTile() {
  const router = useRouter();
  const { data: serviceability } = useServiceability();
  const isOutsideServiceArea = serviceability?.isServiceable === false;

  return (tile: HomeTile) => {
    if (tile.requiresServiceArea && isOutsideServiceArea) {
      router.push('/no-service');
      return;
    }
    router.push(tile.href);
  };
}
