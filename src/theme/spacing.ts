export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radii = {
  xs: 8,
  sm: 10,
  md: 12,
  lg: 14,
  xl: 16,
  xxl: 20,
  xxxl: 26,
  pill: 9999,
} as const;

export const layout = {
  screenPadding: 16,
  hitSlop: 10,
  minTouchTarget: 44,
} as const;

export function getHitSlop(size: number) {
  return Math.max(0, (layout.minTouchTarget - size) / 2);
}
