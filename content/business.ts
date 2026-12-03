import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Cut to order from the counter, arranged for the table.";
export const introduction: string = "Artisan British and European cheeses, slow-cured charcuterie, rotating weekly specials, and made-to-order grazing platters.";
export const publicEmail: string = "counter@finchandrind.example";
export const publicPhone: string = "0117 496 0418";
export const mapAddress: string = "14 Corn Street, Bristol, BS1 1HQ, GB";
export const openingSchedule: string = "Tu-Fr 09:00–18:00; Sa 08:30–17:30; Su 10:00–15:00";

/** Blank phone, address or schedule values omit those details. */
export const business = {
  email: publicEmail,
  phone: publicPhone,
  address: mapAddress,
  hours: parseOpeningHours(openingSchedule),
};

/** Shared location and policy copy, displayed wherever it applies. */
export const counterVisit = {
  heading: 'Find the counter',
  landmark: "We’re a minute’s walk from St Nicholas Market.",
  mapTitle: 'Map showing the delicatessen',
  directions: 'Get directions',
  hours: 'Opening hours',
  closed: 'Closed',
};

export const enquiryNotice = 'Platter requests are enquiries. We confirm arrangements only when the counter team replies. No orders, bookings or payments are confirmed online.';
export const allergenNotice = 'We prepare food on shared boards and use shared utensils. Cross-contact with allergens is possible. Please tell us about any food allergies and ask about ingredients before ordering.';
