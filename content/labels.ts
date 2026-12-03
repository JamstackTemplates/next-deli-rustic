/** Labels shared across routes or used to render a typed collection. */
export const navigation = [
  { href: '/counter/', label: 'Counter' },
  { href: '/platters/', label: 'Platters' },
  { href: '/specials/', label: 'Specials' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const labels = {
  home: 'Home',
  platterEnquiry: 'Enquire about a platter',
  allergens: 'Allergens',
  available: 'In the counter',
  unavailable: 'Currently unavailable',
  noneDeclared: 'None declared',
  rawMilk: 'Raw milk',
  pasteurised: 'Pasteurised',
  vegetarian: 'Vegetarian',
};

export const counterFilters = {
  title: 'Filter the counter',
  all: 'All',
  cheese: 'Cheese category',
  meat: 'Cured-meat style',
  vegetarian: 'Vegetarian cheeses only',
  inCounter: 'In counter today',
  emptyCheeses: 'No cheeses match these filters.',
  emptyMeats: 'No cured meats match these filters.',
  count: 'cuts shown',
};

export const emailCopy = {
  action: 'Copy address',
  copied: 'Copied to clipboard.',
  failed: 'Couldn’t copy — select the address instead.',
};

export const siteLabels = {
  skip: 'Skip to content',
  mainNav: 'Main',
  footerNav: 'Footer',
  seeHours: 'See opening hours',
  pairCheese: 'Pair with',
  pairMeat: 'Try it with',
};
