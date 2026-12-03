import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business, headline, introduction } from '../content/business.ts';
import { cheeses, cheeseCategories, curedMeats, cureStyles } from '../content/counter.ts';
import { platters } from '../content/platters.ts';
import { deliveryRhythm, larderPairings, weeklySpecials, weekLabel } from '../content/specials.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const nonempty = (value: string, field: string) => assert.ok(value.trim(), `${field}: enter a value`);
const validPrice = (value: number, field: string) => assert.ok(
  Number.isFinite(value) && value > 0 && value <= 500 && Math.abs(Math.round(value * 100) - value * 100) < 1e-8,
  `${field}: enter a GBP price from £0.01 to £500 with up to two decimal places`,
);

test('business contact details and FoodEstablishment hours', () => {
  nonempty(headline, 'headline');
  nonempty(introduction, 'introduction');
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: enter a valid public email');
  if (business.hours.length) validateHours(business.hours);
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'FoodEstablishment');
  assert.equal(schema.address?.streetAddress, business.address || undefined);
  assert.equal(schema.telephone, business.phone || undefined);
  assert.equal(schema.openingHoursSpecification?.length ?? 0, business.hours.filter(day => day.opens).length);
});

test('collection IDs are unique, URL-safe anchors and references', () => {
  const seen = new Set<string>();
  for (const [name, collection] of Object.entries({ cheeses, curedMeats, platters, weeklySpecials, deliveryRhythm, larderPairings })) {
    assert.ok(collection.length > 0, `${name}: include at least one entry`);
    for (const item of collection) {
      assert.match(item.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${name}: invalid ID ${item.id}`);
      assert.ok(!seen.has(item.id), `${name}: duplicate ID ${item.id}`);
      seen.add(item.id);
      if ('name' in item) nonempty(item.name, `${item.id}.name`);
      if ('available' in item) assert.equal(typeof item.available, 'boolean', `${item.id}.available: use true or false`);
      if ('priceGbp' in item) validPrice(item.priceGbp, `${item.id}.priceGbp`);
      if ('pricePer100gGbp' in item) validPrice(item.pricePer100gGbp, `${item.id}.pricePer100gGbp`);
      if ('allergens' in item) for (const allergen of item.allergens) nonempty(allergen, `${item.id}.allergens`);
    }
  }
});

test('counter cuts have valid classifications and tasting notes', () => {
  for (const cheese of cheeses) {
    assert.ok(Object.hasOwn(cheeseCategories, cheese.category), `${cheese.id}.category: use a declared category`);
    assert.equal(typeof cheese.pasteurised, 'boolean', `${cheese.id}.pasteurised: use true or false`);
    assert.equal(typeof cheese.vegetarian, 'boolean', `${cheese.id}.vegetarian: use true or false`);
    assert.ok(cheese.allergens.includes('Milk'), `${cheese.id}.allergens: declare Milk`);
    nonempty(cheese.aged, `${cheese.id}.aged`);
  }
  for (const meat of curedMeats) {
    assert.ok(Object.hasOwn(cureStyles, meat.style), `${meat.id}.style: use a declared style`);
    nonempty(meat.cureDuration, `${meat.id}.cureDuration`);
    nonempty(meat.sliceStyle, `${meat.id}.sliceStyle`);
  }
  for (const cut of [...cheeses, ...curedMeats]) {
    for (const key of ['origin', 'tastingNote', 'pairing'] as const) nonempty(cut[key], `${cut.id}.${key}`);
    assert.equal(typeof cut.featured, 'boolean', `${cut.id}.featured: use true or false`);
  }
});

test('platter portions, lead times, and cut references are valid', () => {
  const cheeseById = new Map(cheeses.map(cheese => [cheese.id, cheese]));
  const meatById = new Map(curedMeats.map(meat => [meat.id, meat]));
  for (const platter of platters) {
    const field = platter.id;
    assert.ok(Number.isSafeInteger(platter.servesMin) && Number.isSafeInteger(platter.servesMax)
      && platter.servesMin > 0 && platter.servesMin <= platter.servesMax, `${field}: enter a positive, ordered serving range`);
    assert.ok(Number.isSafeInteger(platter.leadTimeHours) && platter.leadTimeHours > 0, `${field}.leadTimeHours: enter positive whole hours`);
    assert.ok(['paddle', 'oval', 'plank'].includes(platter.boardShape), `${field}.boardShape: use paddle, oval or plank`);
    assert.ok(['Mixed', 'Vegetarian', 'Charcuterie-led'].includes(platter.dietary), `${field}.dietary: use a declared classification`);
    nonempty(platter.summary, `${field}.summary`);
    assert.ok(platter.includes.length, `${field}.includes: add board ingredients`);
    platter.includes.forEach(value => nonempty(value, `${field}.includes`));
    for (const id of platter.featuredCheeseIds) {
      const cheese = cheeseById.get(id);
      assert.ok(cheese, `${field}.featuredCheeseIds: unknown cheese ${id}`);
      if (platter.dietary === 'Vegetarian') assert.ok(cheese.vegetarian, `${field}: ${id} must be vegetarian`);
    }
    for (const id of platter.featuredMeatIds) assert.ok(meatById.has(id), `${field}.featuredMeatIds: unknown meat ${id}`);
    if (platter.dietary === 'Vegetarian') assert.equal(platter.featuredMeatIds.length, 0, `${field}: vegetarian platters cannot contain cured meats`);
  }
});

test('weekly rotation has service windows, shelf weights and one delivery entry per day', () => {
  nonempty(weekLabel, 'weekLabel');
  for (const item of weeklySpecials) {
    for (const key of ['tag', 'description', 'availabilityWindow', 'unit'] as const) nonempty(item[key], `${item.id}.${key}`);
    assert.equal(typeof item.featuredOnHome, 'boolean', `${item.id}.featuredOnHome: use true or false`);
  }
  const days = deliveryRhythm.map(entry => entry.day);
  assert.equal(new Set(days).size, days.length, 'deliveryRhythm: enter each delivery day once');
  for (const entry of deliveryRhythm) {
    nonempty(entry.title, `${entry.id}.title`);
    nonempty(entry.detail, `${entry.id}.detail`);
  }
  for (const entry of larderPairings) {
    nonempty(entry.weight, `${entry.id}.weight`);
    nonempty(entry.pairingNote, `${entry.id}.pairingNote`);
  }
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
