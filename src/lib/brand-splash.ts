import { create } from 'zustand';

type BrandSplashState = {
  isVisible: boolean;
  hide: () => void;
};

export const useBrandSplashStore = create<BrandSplashState>()((set) => ({
  isVisible: true,
  hide: () => set({ isVisible: false }),
}));

export function useIsBrandSplashVisible() {
  return useBrandSplashStore((state) => state.isVisible);
}
