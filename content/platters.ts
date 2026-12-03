export type BoardShape = 'paddle' | 'oval' | 'plank';

/** GBP price is for one board. Lead time is the minimum notice in hours. Cut IDs link to the counter ledger. */
export interface Platter {
  id: string;
  name: string;
  boardShape: BoardShape;
  servesMin: number;
  servesMax: number;
  priceGbp: number;
  leadTimeHours: number;
  dietary: 'Mixed' | 'Vegetarian' | 'Charcuterie-led';
  summary: string;
  includes: readonly string[];
  featuredCheeseIds: readonly string[];
  featuredMeatIds: readonly string[];
  allergens: readonly string[];
  available: boolean;
}

export const platters: readonly Platter[] = [
  {
    id: 'supper-board-small',
    name: 'The Supper Table Board',
    boardShape: 'paddle', servesMin: 4, servesMax: 6, priceGbp: 54, leadTimeHours: 24, dietary: 'Mixed',
    summary: 'An unhurried evening board balancing three British cheeses and two cured meats with sharp counter pickles.',
    includes: ['Three artisan cheeses (450g total)', 'Two sliced cured meats (200g total)', 'Quince membrillo', 'Tarragon cornichons', 'Seeded rye crackers', 'Seasonal grapes'],
    featuredCheeseIds: ['westcombe-clothbound-cheddar', 'st-jude-soft-curd', 'colston-bassett-stilton'],
    featuredMeatIds: ['coppa-fennel-cured', 'finocchiona-wild-fennel-salami'],
    allergens: ['Milk', 'Gluten', 'Sulphites'], available: true,
  },
  {
    id: 'cellar-gathering-medium',
    name: 'The Cellar Gathering Platter',
    boardShape: 'oval', servesMin: 8, servesMax: 12, priceGbp: 96, leadTimeHours: 48, dietary: 'Mixed',
    summary: 'Built for birthdays, housewarmings and studio lunches with five cheeses across every rind style and three slow-cured meats.',
    includes: ['Five artisan cheeses (800g total)', 'Three cured meats (350g total)', 'Somerset comb honey', 'Damson chutney', 'Gordal olives', 'Pickled walnuts', 'Sourdough crisps'],
    featuredCheeseIds: ['westcombe-clothbound-cheddar', 'rollright-spruce-rind', 'comte-marcel-petite-24', 'colston-bassett-stilton', 'sinodun-hill-ash-goat'],
    featuredMeatIds: ['coppa-fennel-cured', 'venison-bresaola-juniper', 'jamon-serrano-gran-reserva'],
    allergens: ['Milk', 'Gluten', 'Sulphites', 'Tree nuts'], available: true,
  },
  {
    id: 'meadow-vegetarian-board',
    name: 'The Meadow Cheese & Larder Board',
    boardShape: 'oval', servesMin: 6, servesMax: 8, priceGbp: 68, leadTimeHours: 24, dietary: 'Vegetarian',
    summary: 'Three vegetarian-rennet farmhouse cheeses paired with warm-spiced preserves, marinated vegetables and toasted seeds.',
    includes: ['Three vegetarian artisan cheeses (600g total)', 'Whipped herb curd', 'Roasted orchard figs', 'Marinated artichokes', 'Oatcakes', 'Quince membrillo'],
    featuredCheeseIds: ['sinodun-hill-ash-goat', 'wigmore-ewe-brie', 'cashel-blue-irish'],
    featuredMeatIds: [],
    allergens: ['Milk', 'Gluten', 'Sesame'], available: true,
  },
  {
    id: 'feast-table-large',
    name: 'The Long-Table Feast Platter',
    boardShape: 'plank', servesMin: 16, servesMax: 22, priceGbp: 175, leadTimeHours: 72, dietary: 'Charcuterie-led',
    summary: 'A full table spread cut to order on the morning of your gathering, pairing five cured meats with five aged and soft wheels.',
    includes: ['Five artisan cheeses (1.4kg total)', 'Five cured meats (750g total)', 'Warm rosemary breadsticks', 'Damson chutney', 'Gordal olives', 'Cornichons', 'Comb honey', 'Orchard fruit'],
    featuredCheeseIds: ['westcombe-clothbound-cheddar', 'rollright-spruce-rind', 'comte-marcel-petite-24', 'st-jude-soft-curd', 'colston-bassett-stilton'],
    featuredMeatIds: ['coppa-fennel-cured', 'finocchiona-wild-fennel-salami', 'venison-bresaola-juniper', 'jamon-serrano-gran-reserva', 'nduja-calabrian-spread'],
    allergens: ['Milk', 'Gluten', 'Sulphites'], available: true,
  },
];
