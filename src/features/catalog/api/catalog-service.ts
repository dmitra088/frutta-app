import { ApiError } from '@/lib/api/api-error';
import { mockRequest } from '@/lib/api/mock-request';
import { db } from '@/mocks/db';
import { MENU_DAYS, MENU_ITEMS_PER_DAY, menuNote } from '@/mocks/fixtures/catalog';
import { upcomingWeekdays } from '@/mocks/time';

import type {
  DailyMenu,
  DailySpecial,
  Product,
  ProductCategory,
  SpecialCategory,
  WeeklyMenuOverview,
} from '../types';

export type DailyMenuParams = {
  mealId: string;
  date: string;
};

export const catalogService = {
  getProductCategories: () =>
    mockRequest<ProductCategory[]>(() =>
      db.productCategories.map((category) => ({
        ...category,
        productCount: db.products.filter((product) => product.categoryId === category.id).length,
      })),
    ),

  getProducts: (categoryId: string) =>
    mockRequest<Product[]>(() =>
      db.products.filter((product) => product.categoryId === categoryId),
    ),

  getSpecialCategories: () => mockRequest<SpecialCategory[]>(() => db.specialCategories),

  getDailySpecials: (categoryId: string) =>
    mockRequest<DailySpecial[]>(() => {
      const category = db.specialCategories.find((item) => item.id === categoryId);
      if (!category?.isAvailable) {
        return [];
      }
      return db.dailySpecials.filter((special) => special.categoryId === categoryId);
    }),

  getWeeklyMenuOverview: () =>
    mockRequest<WeeklyMenuOverview>(() => ({
      meals: db.mealCategories,
      dates: upcomingWeekdays(MENU_DAYS),
      note: menuNote,
    })),

  getDailyMenu: ({ mealId, date }: DailyMenuParams) =>
    mockRequest<DailyMenu>(() => {
      const meal = db.mealCategories.find((item) => item.id === mealId);
      if (!meal) {
        throw new ApiError('This menu is not available.', 404);
      }
      const pool = meal.isAvailable ? (db.menuItems[mealId] ?? []) : [];
      const dayIndex = Math.max(0, upcomingWeekdays(MENU_DAYS).indexOf(date));
      const count = Math.min(MENU_ITEMS_PER_DAY, pool.length);
      const items = Array.from(
        { length: count },
        (_, offset) => pool[(dayIndex + offset) % pool.length],
      ).filter((item) => item !== undefined);
      return { mealId: meal.id, mealName: meal.name, date, items };
    }),
};
