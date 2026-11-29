import type { EventCollection, EventItem, EventPackage } from '@/features/events/types';

export const eventTypeFixtures = [
  { id: 'birthday', name: 'Birthday' },
  { id: 'wedding', name: 'Wedding' },
  { id: 'corporate', name: 'Corporate' },
];

export const eventCollectionFixtures: EventCollection[] = [
  {
    id: 'birthday-party-combo',
    typeId: 'birthday',
    title: 'Birthday Party Combo',
    subtitle: 'Serves 10 · cakes, snacks & juices',
    imageUrl: null,
  },
  {
    id: 'kids-fruit-platter',
    typeId: 'birthday',
    title: 'Kids Fruit Platter',
    subtitle: 'Custom themes on request',
    imageUrl: null,
  },
  {
    id: 'wedding-welcome',
    typeId: 'wedding',
    title: 'Wedding Welcome Drinks',
    subtitle: 'Mocktails & fresh juices for 100+ guests',
    imageUrl: null,
  },
  {
    id: 'mehendi-snack-counter',
    typeId: 'wedding',
    title: 'Mehendi Snack Counter',
    subtitle: 'Chaat, fruit cups & a live juice bar',
    imageUrl: null,
  },
  {
    id: 'office-fruit-subscription',
    typeId: 'corporate',
    title: 'Office Fruit Subscription',
    subtitle: 'Weekly fresh fruit baskets for teams',
    imageUrl: null,
  },
  {
    id: 'conference-refreshments',
    typeId: 'corporate',
    title: 'Conference Refreshments',
    subtitle: 'Juices, snacks & healthy bowls',
    imageUrl: null,
  },
];

export const eventPackageFixtures: EventPackage[] = [
  {
    id: 'classic-combo',
    typeId: 'birthday',
    name: 'Classic Combo',
    caption: 'Serves 10',
    imageUrl: null,
  },
  {
    id: 'deluxe-combo',
    typeId: 'birthday',
    name: 'Deluxe Combo',
    caption: 'Serves 20',
    imageUrl: null,
  },
  {
    id: 'juice-bar-setup',
    typeId: 'birthday',
    name: 'Juice Bar Setup',
    caption: 'Add-on',
    imageUrl: null,
  },
  { id: 'fruit-cake', typeId: 'birthday', name: 'Fruit Cake', caption: '1kg', imageUrl: null },
  {
    id: 'wedding-welcome-drinks',
    typeId: 'wedding',
    name: 'Welcome Drinks',
    caption: '100 guests',
    imageUrl: null,
  },
  {
    id: 'wedding-dessert-platter',
    typeId: 'wedding',
    name: 'Dessert Platter',
    caption: 'Serves 50',
    imageUrl: null,
  },
  {
    id: 'wedding-fruit-carving',
    typeId: 'wedding',
    name: 'Fruit Carving',
    caption: 'Centrepiece',
    imageUrl: null,
  },
  {
    id: 'wedding-chaat-counter',
    typeId: 'wedding',
    name: 'Chaat Counter',
    caption: 'Add-on',
    imageUrl: null,
  },
  {
    id: 'corporate-team-basket',
    typeId: 'corporate',
    name: 'Team Fruit Basket',
    caption: 'Serves 15',
    imageUrl: null,
  },
  {
    id: 'corporate-meeting-box',
    typeId: 'corporate',
    name: 'Meeting Snack Box',
    caption: 'Serves 10',
    imageUrl: null,
  },
  {
    id: 'corporate-lunch-bowls',
    typeId: 'corporate',
    name: 'Healthy Lunch Bowls',
    caption: 'Per head',
    imageUrl: null,
  },
  {
    id: 'corporate-juice-shots',
    typeId: 'corporate',
    name: 'Juice Shots',
    caption: 'Pack of 12',
    imageUrl: null,
  },
];

type EventItemSeed = Omit<EventItem, 'imageUrl' | 'shareUrl'>;

const eventItemSeeds: EventItemSeed[] = [
  {
    id: 'party-snack-box',
    packageId: 'classic-combo',
    name: 'Party Snack Box',
    summary: 'Assorted fried & baked bites · serves 10',
    servesLabel: 'Serves 10',
    startingPrice: 28,
    description:
      'A generous mix of fresh-fried and oven-baked bites — murukku, samosas, cutlets and seasonal fruit skewers. Assembled the morning of your event and delivered chilled. Customise the spread from the options below.',
  },
  {
    id: 'fresh-juice-crate',
    packageId: 'classic-combo',
    name: 'Fresh Juice Crate',
    summary: '12 assorted cold-pressed bottles',
    servesLabel: 'Serves 12',
    startingPrice: 30,
    description:
      'Twelve 300ml bottles of our best-selling cold-pressed juices — orange, watermelon, ABC and detox green. Packed in an insulated crate with ice packs so every bottle stays chilled through the party.',
  },
  {
    id: 'grand-party-platter',
    packageId: 'deluxe-combo',
    name: 'Grand Party Platter',
    summary: 'Mini sandwiches, cutlets & fruit skewers · serves 20',
    servesLabel: 'Serves 20',
    startingPrice: 52,
    description:
      'Two tiers of crowd favourites: grilled mini sandwiches, crispy veg cutlets, paneer bites and rainbow fruit skewers. Plated on reusable trays and delivered an hour before your guests arrive.',
  },
  {
    id: 'mocktail-bar-kit',
    packageId: 'deluxe-combo',
    name: 'Mocktail Bar Kit',
    summary: 'Virgin mojito, fruit punch & lemonade for 20',
    servesLabel: 'Serves 20',
    startingPrice: 45,
    description:
      'Everything you need for a self-serve mocktail corner — fresh mint, cut citrus, syrups and three ready-to-pour bases. Comes with cups, stirrers and a printed recipe card.',
  },
  {
    id: 'live-juice-counter',
    packageId: 'juice-bar-setup',
    name: 'Live Juice Counter',
    summary: 'Fresh juices pressed on the spot · 2 hours',
    servesLabel: 'Up to 40 guests',
    startingPrice: 60,
    description:
      'Our juice crew sets up a branded counter and presses four seasonal juices live for two hours. Perfect for daytime parties and school celebrations.',
  },
  {
    id: 'smoothie-station',
    packageId: 'juice-bar-setup',
    name: 'Smoothie Station',
    summary: 'Three seasonal smoothies with toppings',
    servesLabel: 'Up to 30 guests',
    startingPrice: 48,
    description:
      'Thick, chilled smoothies blended to order with granola, seeds and fruit toppings on the side. Choose three flavours from our seasonal list when you enquire.',
  },
  {
    id: 'fresh-fruit-cake',
    packageId: 'fruit-cake',
    name: 'Fresh Fruit Cake',
    summary: 'Sponge layered with cream & seasonal fruit · 1kg',
    servesLabel: 'Serves 8–10',
    startingPrice: 22,
    description:
      'A light vanilla sponge layered with whipped cream and the freshest fruit of the week. Personalised message included — just tell us the name when you enquire.',
  },
  {
    id: 'fruit-tart-box',
    packageId: 'fruit-cake',
    name: 'Fruit Tart Box',
    summary: '12 mini tarts with custard & berries',
    servesLabel: 'Serves 12',
    startingPrice: 18,
    description:
      'Buttery tart shells filled with vanilla custard and topped with glazed berries and kiwi. Boxed in a dozen and best enjoyed the same day.',
  },
  {
    id: 'rose-sharbat-service',
    packageId: 'wedding-welcome-drinks',
    name: 'Rose Sharbat Service',
    summary: 'Chilled rose sharbat & nannari for arrivals',
    servesLabel: 'Serves 100',
    startingPrice: 120,
    description:
      'Traditional welcome drinks served in copper tumblers by our uniformed team. Includes rose sharbat, nannari sherbet and spiced buttermilk.',
  },
  {
    id: 'citrus-cooler-station',
    packageId: 'wedding-welcome-drinks',
    name: 'Citrus Cooler Station',
    summary: 'Lemon-mint and orange coolers on tap',
    servesLabel: 'Serves 100',
    startingPrice: 110,
    description:
      'Two glass dispensers of freshly squeezed coolers, refilled throughout the reception. A refreshing start for guests arriving on warm evenings.',
  },
  {
    id: 'fruit-custard-cups',
    packageId: 'wedding-dessert-platter',
    name: 'Fruit Custard Cups',
    summary: '50 chilled cups with seasonal fruit',
    servesLabel: 'Serves 50',
    startingPrice: 75,
    description:
      'Classic vanilla custard folded with diced seasonal fruit and served chilled in individual cups. Easy to pass around during long ceremonies.',
  },
  {
    id: 'mini-dessert-jars',
    packageId: 'wedding-dessert-platter',
    name: 'Mini Dessert Jars',
    summary: 'Mango mousse & berry parfait jars',
    servesLabel: 'Serves 50',
    startingPrice: 90,
    description:
      'Layered dessert jars in two flavours, finished with fresh fruit and crumble. Delivered on a tiered display stand that we collect after the event.',
  },
  {
    id: 'watermelon-carving',
    packageId: 'wedding-fruit-carving',
    name: 'Watermelon Carving',
    summary: 'Hand-carved floral centrepiece',
    servesLabel: '1 centrepiece',
    startingPrice: 40,
    description:
      'An intricately carved watermelon centrepiece made on the morning of your event. Pair it with a fruit tower for a showstopping buffet table.',
  },
  {
    id: 'fruit-tower',
    packageId: 'wedding-fruit-carving',
    name: 'Fruit Tower',
    summary: 'Three-tier display of cut fruit',
    servesLabel: 'Serves 60',
    startingPrice: 85,
    description:
      'A three-tier stand loaded with ready-to-eat seasonal fruit, garnished with mint and edible flowers. Replenished once during the event.',
  },
  {
    id: 'sprouts-chaat-counter',
    packageId: 'wedding-chaat-counter',
    name: 'Sprouts Chaat Counter',
    summary: 'Live chaat with sprouts, corn & chutneys',
    servesLabel: 'Serves 80',
    startingPrice: 95,
    description:
      'A live counter serving tangy sprouts chaat, sweet corn cups and fruit chaat with house-made chutneys. Light, healthy and always a crowd favourite.',
  },
  {
    id: 'fruit-chaat-cups',
    packageId: 'wedding-chaat-counter',
    name: 'Fruit Chaat Cups',
    summary: 'Tangy fruit chaat in eco cups',
    servesLabel: 'Serves 50',
    startingPrice: 55,
    description:
      'Seasonal fruit tossed with chaat masala, lime and mint, packed in compostable cups. Ideal for mehendi and sangeet afternoons.',
  },
  {
    id: 'weekly-fruit-basket',
    packageId: 'corporate-team-basket',
    name: 'Weekly Fruit Basket',
    summary: 'Seasonal whole fruits delivered every Monday',
    servesLabel: 'Serves 15',
    startingPrice: 35,
    description:
      'A rotating basket of apples, bananas, oranges and seasonal specials delivered to your office every Monday morning. Pause or resize anytime.',
  },
  {
    id: 'cut-fruit-trays',
    packageId: 'corporate-team-basket',
    name: 'Cut Fruit Trays',
    summary: 'Ready-to-eat fruit trays for meetings',
    servesLabel: 'Serves 15',
    startingPrice: 32,
    description:
      'Neatly cut fruit arranged on sealed trays with forks and napkins. Delivered chilled thirty minutes before your meeting starts.',
  },
  {
    id: 'healthy-snack-box',
    packageId: 'corporate-meeting-box',
    name: 'Healthy Snack Box',
    summary: 'Roasted makhana, trail mix & juices',
    servesLabel: 'Serves 10',
    startingPrice: 26,
    description:
      'Individual snack boxes with roasted makhana, trail mix, a fruit cup and a 200ml juice. No mess, no plates — just hand them out.',
  },
  {
    id: 'sandwich-platter',
    packageId: 'corporate-meeting-box',
    name: 'Sandwich Platter',
    summary: 'Grilled veg & paneer sandwiches',
    servesLabel: 'Serves 10',
    startingPrice: 30,
    description:
      'Twenty triangles of grilled sandwiches on multigrain bread — veg, paneer tikka and corn-spinach — with mint chutney on the side.',
  },
  {
    id: 'buddha-bowl',
    packageId: 'corporate-lunch-bowls',
    name: 'Buddha Bowl',
    summary: 'Quinoa, roasted veggies & hummus',
    servesLabel: '1 person',
    startingPrice: 9,
    description:
      'A balanced bowl of quinoa, roasted vegetables, chickpeas and hummus with a lemon-tahini drizzle. Ordered per head for team lunches.',
  },
  {
    id: 'paneer-power-bowl',
    packageId: 'corporate-lunch-bowls',
    name: 'Paneer Power Bowl',
    summary: 'Grilled paneer, brown rice & greens',
    servesLabel: '1 person',
    startingPrice: 10,
    description:
      'High-protein grilled paneer over brown rice with sautéed greens and a tangy tomato dressing. Comes in a sealed, microwave-safe bowl.',
  },
  {
    id: 'immunity-shots',
    packageId: 'corporate-juice-shots',
    name: 'Immunity Shots',
    summary: 'Ginger, turmeric & amla · 60ml each',
    servesLabel: 'Pack of 12',
    startingPrice: 18,
    description:
      'Fiery little shots of cold-pressed ginger, turmeric and amla to keep the team going through flu season.',
  },
  {
    id: 'detox-shots',
    packageId: 'corporate-juice-shots',
    name: 'Detox Shots',
    summary: 'Wheatgrass, cucumber & lime · 60ml each',
    servesLabel: 'Pack of 12',
    startingPrice: 18,
    description:
      'Fresh wheatgrass, cucumber and lime pressed into quick 60ml shots. A clean, green pick-me-up for afternoon slumps.',
  },
];

export const eventItemFixtures: EventItem[] = eventItemSeeds.map((item) => ({
  ...item,
  imageUrl: null,
  shareUrl: `https://frutta.app/events/${item.id}`,
}));
