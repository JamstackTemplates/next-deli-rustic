import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = business.hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
    '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes,
  }] : []);
  return {
    '@context': 'https://schema.org', '@type': 'FoodEstablishment',
    name: site.name, description: site.description, email: business.email,
    servesCuisine: 'Delicatessen', priceRange: '££',
    ...(business.address ? { address: { '@type': 'PostalAddress', streetAddress: business.address } } : {}),
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(url ? { url, image: `${url}og.png` } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
