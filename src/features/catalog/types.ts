export type ProductCategory = {
  id: string;
  name: string;
  productCount: number;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  imageUrl: string | null;
};

export type SpecialCategory = {
  id: string;
  name: string;
  isAvailable: boolean;
};

export type DailySpecial = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  imageUrl: string | null;
};

export type MealCategory = {
  id: string;
  name: string;
  isAvailable: boolean;
};

export type MenuItem = {
  id: string;
  name: string;
  detail: string;
  price: number;
};

export type WeeklyMenuOverview = {
  meals: MealCategory[];
  dates: string[];
  note: string;
};

export type DailyMenu = {
  mealId: string;
  mealName: string;
  date: string;
  items: MenuItem[];
};

export type CartItemInput = {
  itemId: string;
  name: string;
  unitPrice: number;
};

export type CartLine = CartItemInput & {
  quantity: number;
};
