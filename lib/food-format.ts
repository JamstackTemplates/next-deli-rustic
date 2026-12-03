const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const boardPounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0, maximumFractionDigits: 2 });
export const gbp = (value: number) => pounds.format(value);
export const boardPrice = (value: number) => boardPounds.format(value);
