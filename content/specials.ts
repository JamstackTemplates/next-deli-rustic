import type { Day } from '../lib/hours.ts';

export const weekLabel = 'This week on the chalkboard';

/** Update the window, GBP price per unit, availability, and homepage selection as specials rotate. */
export interface WeeklySpecial {
  id: string;
  name: string;
  tag: 'Hot Counter' | 'Guest Wheel' | 'Baked Cheese' | 'Larder Jar' | 'Weekend Special';
  availabilityWindow: string;
  priceGbp: number;
  unit: string;
  description: string;
  allergens: readonly string[];
  available: boolean;
  featuredOnHome: boolean;
  rawMilk?: boolean;
}

export const weeklySpecials: readonly WeeklySpecial[] = [
  {
    id: 'comte-nduja-toastie', name: "Comté, 'Nduja & Pickled Fennel Toastie", tag: 'Hot Counter',
    availabilityWindow: 'Tue – Fri, 11:30–14:30', priceGbp: 9.5, unit: 'each',
    description: "Pressed sourdough packed with melted 24-month Comté, spicy Calabrian 'nduja, and house-pickled fennel.",
    allergens: ['Milk', 'Gluten', 'Mustard'], available: true, featuredOnHome: true,
  },
  {
    id: 'rosemary-baked-rollright', name: 'Spruce-Wrapped Baked Rollright Kit', tag: 'Baked Cheese',
    availabilityWindow: 'All week', priceGbp: 16.5, unit: 'whole 250g wheel',
    description: 'Whole Rollright tucked in its spruce band with garlic cloves, fresh rosemary, and baking instructions for home.',
    allergens: ['Milk'], available: true, featuredOnHome: true,
  },
  {
    id: 'guest-wheel-beaufort-alpage', name: "Beaufort Chalet d'Alpage Summer Wheel", tag: 'Guest Wheel',
    availabilityWindow: 'While the wheel lasts', priceGbp: 6.4, unit: 'per 100g',
    description: 'High-pasture Savoyard mountain cheese with rich floral pasture and toasted hazelnut notes.',
    allergens: ['Milk'], available: true, featuredOnHome: true, rawMilk: true,
  },
  {
    id: 'mortadella-pistachio-focaccia', name: 'Rosemary Focaccia with Pistachio Mortadella', tag: 'Hot Counter',
    availabilityWindow: 'Thu – Sat, from 11:00', priceGbp: 10.5, unit: 'each',
    description: 'Folded Bologna mortadella, whipped ricotta, lemon zest, and cracked black pepper on morning-baked focaccia.',
    allergens: ['Gluten', 'Milk', 'Tree nuts'], available: true, featuredOnHome: false,
  },
  {
    id: 'spiced-quince-membrillo', name: 'House-Set Quince & Bay Leaf Membrillo', tag: 'Larder Jar',
    availabilityWindow: 'Small batch — 18 blocks', priceGbp: 6.8, unit: '200g block',
    description: "Slow-cooked orchard quince paste infused with bay leaf and lemon peel, cut to pair with blue and aged ewes' milk cheeses.",
    allergens: [], available: true, featuredOnHome: false,
  },
  {
    id: 'weekend-tasting-flight', name: 'Saturday Counter Tasting Box for Two', tag: 'Weekend Special',
    availabilityWindow: 'Sat & Sun only', priceGbp: 24, unit: 'box',
    description: 'Four hand-picked counter wedges, two cured meats, olives, and rye crackers boxed for a park lunch or relaxed supper.',
    allergens: ['Milk', 'Gluten', 'Sulphites'], available: true, featuredOnHome: false,
  },
];

/** Ordered weekly delivery notes. Each day should occur once. */
export const deliveryRhythm: readonly { id: string; day: Day; title: string; detail: string }[] = [
  { id: 'tue-west-country-dairy', day: 'Tuesday', title: 'Farmhouse wheels', detail: 'West Country and British farmhouse cheeses arrive from maturing rooms.' },
  { id: 'wed-cured-charcuterie', day: 'Wednesday', title: 'The curing room', detail: "Continental and British air-dried hams, salamis and 'nduja are restocked." },
  { id: 'thu-sourdough-focaccia', day: 'Thursday', title: 'Out of the oven', detail: 'Hearth-baked sourdough loaves, rosemary focaccia and rye crackers arrive.' },
  { id: 'fri-baked-wheels-platters', day: 'Friday', title: 'The weekend prep', detail: 'We wrap baking wheels in spruce and assemble platter orders for the weekend.' },
  { id: 'sat-market-tasting', day: 'Saturday', title: 'A taste at the counter', detail: 'We set out a morning tasting board with the guest wheel of the week.' },
];

/** Packed weight, GBP price per jar or box, and a suggested counter pairing. */
export const larderPairings: readonly { id: string; name: string; weight: string; priceGbp: number; pairingNote: string; available: boolean }[] = [
  { id: 'damson-port-chutney', name: 'Spiced Damson & Port Chutney', weight: '210g jar', priceGbp: 5.5, pairingNote: 'Bright sharpness alongside clothbound cheddar.', available: true },
  { id: 'somerset-comb-honey', name: 'Raw Wildflower Comb Honey', weight: '200g frame', priceGbp: 8.2, pairingNote: "Drizzle over soft goat's cheese or blue wedges.", available: true },
  { id: 'cornichons-tarragon', name: 'Extra-Fine Tarragon Cornichons', weight: '240g jar', priceGbp: 4.6, pairingNote: 'Crisp vinegar snap for rich coppa and melting alpine wheels.', available: true },
  { id: 'seeded-rye-crackers', name: 'Charcoal & Fennel Seeded Rye Crackers', weight: '140g box', priceGbp: 4.4, pairingNote: 'A sturdy crunch for soft bloomy rinds.', available: true },
  { id: 'gordal-picante-olives', name: 'Pitted Gordal Olives with Guindilla', weight: '250g tub', priceGbp: 5.2, pairingNote: 'Meaty Seville olives with gentle chilli warmth.', available: true },
];
