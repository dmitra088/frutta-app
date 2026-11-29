import type {
  DailySpecial,
  MealCategory,
  MenuItem,
  Product,
  SpecialCategory,
} from '@/features/catalog/types';

export const productCategoryFixtures = [
  { id: 'juices', name: 'Juices' },
  { id: 'salads', name: 'Salads' },
  { id: 'bowls', name: 'Bowls' },
  { id: 'wraps', name: 'Wraps' },
];

export const productFixtures: Product[] = [
  {
    id: 'fresh-orange-juice',
    categoryId: 'juices',
    name: 'Fresh Orange Juice',
    description: 'Cold-pressed daily, no added sugar — 300ml',
    imageUrl: null,
  },
  {
    id: 'watermelon-cooler',
    categoryId: 'juices',
    name: 'Watermelon Cooler',
    description: 'Seasonal melon blend with fresh mint',
    imageUrl: null,
  },
  {
    id: 'detox-green-juice',
    categoryId: 'juices',
    name: 'Detox Green Juice',
    description: 'Spinach, apple, celery & ginger',
    imageUrl: null,
  },
  {
    id: 'pineapple-punch',
    categoryId: 'juices',
    name: 'Pineapple Punch',
    description: 'Pineapple, lime and a hint of chilli — 300ml',
    imageUrl: null,
  },
  {
    id: 'abc-booster',
    categoryId: 'juices',
    name: 'ABC Booster',
    description: 'Apple, beetroot & carrot — 300ml',
    imageUrl: null,
  },
  {
    id: 'classic-fruit-salad',
    categoryId: 'salads',
    name: 'Classic Fruit Salad',
    description: 'Seasonal fruits with a honey-lime dressing',
    imageUrl: null,
  },
  {
    id: 'greek-garden-salad',
    categoryId: 'salads',
    name: 'Greek Garden Salad',
    description: 'Cucumber, olives, feta & cherry tomatoes',
    imageUrl: null,
  },
  {
    id: 'sprouts-chaat',
    categoryId: 'salads',
    name: 'Sprouts Chaat',
    description: 'Moong sprouts, onion, tomato & lemon',
    imageUrl: null,
  },
  {
    id: 'quinoa-crunch',
    categoryId: 'salads',
    name: 'Quinoa Crunch',
    description: 'Quinoa, chickpeas, peppers & mint',
    imageUrl: null,
  },
  {
    id: 'acai-berry-bowl',
    categoryId: 'bowls',
    name: 'Acai Berry Bowl',
    description: 'Acai, banana, granola & mixed berries',
    imageUrl: null,
  },
  {
    id: 'tropical-smoothie-bowl',
    categoryId: 'bowls',
    name: 'Tropical Smoothie Bowl',
    description: 'Mango, pineapple & toasted coconut flakes',
    imageUrl: null,
  },
  {
    id: 'curd-rice-bowl',
    categoryId: 'bowls',
    name: 'Curd Rice Bowl',
    description: 'Tempered curd rice with pomegranate pearls',
    imageUrl: null,
  },
  {
    id: 'paneer-tikka-wrap',
    categoryId: 'wraps',
    name: 'Paneer Tikka Wrap',
    description: 'Grilled paneer, peppers & mint mayo',
    imageUrl: null,
  },
  {
    id: 'falafel-wrap',
    categoryId: 'wraps',
    name: 'Falafel Wrap',
    description: 'Falafel, hummus & pickled vegetables',
    imageUrl: null,
  },
  {
    id: 'veg-kathi-roll',
    categoryId: 'wraps',
    name: 'Veg Kathi Roll',
    description: 'Spiced vegetables rolled in a flaky paratha',
    imageUrl: null,
  },
];

export const specialCategoryFixtures: SpecialCategory[] = [
  { id: 'combos', name: 'Combos', isAvailable: true },
  { id: 'snacks', name: 'Snacks', isAvailable: true },
  { id: 'sweets', name: 'Sweets', isAvailable: false },
];

export const dailySpecialFixtures: DailySpecial[] = [
  { id: 'double-burger', categoryId: 'combos', name: 'Double Burger', price: 8, imageUrl: null },
  { id: 'paneer-wrap', categoryId: 'combos', name: 'Paneer Wrap', price: 6, imageUrl: null },
  { id: 'veg-thali', categoryId: 'combos', name: 'Veg Thali', price: 7, imageUrl: null },
  { id: 'fruit-salad', categoryId: 'combos', name: 'Fruit Salad', price: 5, imageUrl: null },
  { id: 'samosa-plate', categoryId: 'snacks', name: 'Samosa Plate', price: 3, imageUrl: null },
  { id: 'murukku-pack', categoryId: 'snacks', name: 'Murukku Pack', price: 2.5, imageUrl: null },
  { id: 'veg-cutlet', categoryId: 'snacks', name: 'Veg Cutlet', price: 3, imageUrl: null },
  { id: 'masala-corn', categoryId: 'snacks', name: 'Masala Corn Cup', price: 2, imageUrl: null },
  { id: 'gulab-jamun', categoryId: 'sweets', name: 'Gulab Jamun', price: 3, imageUrl: null },
  { id: 'fruit-custard', categoryId: 'sweets', name: 'Fruit Custard', price: 4, imageUrl: null },
];

export const mealCategoryFixtures: MealCategory[] = [
  { id: 'breakfast', name: 'Breakfast', isAvailable: true },
  { id: 'lunch', name: 'Lunch', isAvailable: true },
  { id: 'dinner', name: 'Dinner', isAvailable: false },
];

export const menuItemFixtures: Record<string, MenuItem[]> = {
  breakfast: [
    { id: 'idli-sambar', name: 'Idli & Sambar', detail: '2 pcs · coconut chutney', price: 3 },
    { id: 'fruit-bowl', name: 'Fruit Bowl', detail: 'seasonal · 250g pack', price: 4 },
    { id: 'masala-oats', name: 'Masala Oats', detail: 'veg · 1 bowl', price: 3 },
    { id: 'poha', name: 'Poha', detail: 'veg · 1 plate', price: 3 },
    { id: 'pongal-vada', name: 'Pongal & Vada', detail: '1 plate · sambar', price: 4 },
    { id: 'upma', name: 'Upma', detail: 'veg · 1 plate', price: 3 },
    { id: 'ragi-dosa', name: 'Ragi Dosa', detail: '2 pcs · tomato chutney', price: 4 },
  ],
  lunch: [
    { id: 'veg-thali-lunch', name: 'Veg Thali', detail: 'rice, dal & 2 curries', price: 7 },
    { id: 'curd-rice', name: 'Curd Rice', detail: 'tempered · pickle', price: 4 },
    { id: 'veg-biryani', name: 'Veg Biryani', detail: 'raita · 1 plate', price: 6 },
    { id: 'chapati-kurma', name: 'Chapati & Kurma', detail: '3 pcs · veg kurma', price: 5 },
    { id: 'lemon-rice', name: 'Lemon Rice', detail: '1 plate · papad', price: 4 },
    { id: 'sambar-rice', name: 'Sambar Rice', detail: '1 plate · poriyal', price: 5 },
  ],
  dinner: [],
};

export const MENU_ITEMS_PER_DAY = 3;
export const MENU_DAYS = 5;
export const menuNote = 'Planned for the week — sent based on kitchen availability, not day-wise.';
