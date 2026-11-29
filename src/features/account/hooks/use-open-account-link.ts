import { useRouter } from 'expo-router';

import type { AccountLink } from '../types';

export function useOpenAccountLink() {
  const router = useRouter();

  return (link: AccountLink) => {
    if (link.method === 'navigate') {
      router.navigate(link.href);
      return;
    }
    router.push(link.href);
  };
}
