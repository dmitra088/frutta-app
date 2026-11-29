import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query';

import { catalogService } from './catalog-service';

export const catalogKeys = {
  all: ['catalog'] as const,
  productCategories: () => [...catalogKeys.all, 'product-categories'] as const,
  products: (categoryId: string) => [...catalogKeys.all, 'products', categoryId] as const,
  specialCategories: () => [...catalogKeys.all, 'special-categories'] as const,
  dailySpecials: (categoryId: string) =>
    [...catalogKeys.all, 'daily-specials', categoryId] as const,
  weeklyMenu: () => [...catalogKeys.all, 'weekly-menu'] as const,
  dailyMenu: (mealId: string, date: string) =>
    [...catalogKeys.all, 'daily-menu', mealId, date] as const,
};

export function useProductCategories() {
  return useQuery({
    queryKey: catalogKeys.productCategories(),
    queryFn: catalogService.getProductCategories,
  });
}

export function useProducts(categoryId: string | null | undefined) {
  return useQuery({
    queryKey: catalogKeys.products(categoryId ?? ''),
    queryFn: categoryId ? () => catalogService.getProducts(categoryId) : skipToken,
    placeholderData: keepPreviousData,
  });
}

export function useSpecialCategories() {
  return useQuery({
    queryKey: catalogKeys.specialCategories(),
    queryFn: catalogService.getSpecialCategories,
  });
}

export function useDailySpecials(categoryId: string | null | undefined) {
  return useQuery({
    queryKey: catalogKeys.dailySpecials(categoryId ?? ''),
    queryFn: categoryId ? () => catalogService.getDailySpecials(categoryId) : skipToken,
    placeholderData: keepPreviousData,
  });
}

export function useWeeklyMenuOverview() {
  return useQuery({
    queryKey: catalogKeys.weeklyMenu(),
    queryFn: catalogService.getWeeklyMenuOverview,
  });
}

export function useDailyMenu(mealId: string | null | undefined, date: string | null | undefined) {
  return useQuery({
    queryKey: catalogKeys.dailyMenu(mealId ?? '', date ?? ''),
    queryFn: mealId && date ? () => catalogService.getDailyMenu({ mealId, date }) : skipToken,
    placeholderData: keepPreviousData,
  });
}
