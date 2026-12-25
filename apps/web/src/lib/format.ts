import type { DateString, DateTimeString, Decimal } from '@/types';

const LOCALE = 'en-US';
const CURRENCY = 'USD';

const money = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY });
// Utility prices are stored with 4 decimals.
const unitPrice = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: CURRENCY,
  maximumFractionDigits: 4,
});
// UTC keeps a YYYY-MM-DD value on the same calendar day in every timezone.
const date = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeZone: 'UTC' });
const dateTime = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeStyle: 'short' });

export function formatMoney(amount: Decimal): string {
  return money.format(Number(amount));
}

export function formatDate(value: DateString): string {
  return date.format(new Date(value));
}

export function formatUnitPrice(amount: Decimal): string {
  return unitPrice.format(Number(amount));
}

/** In the viewer's timezone. */
export function formatDateTime(value: DateTimeString): string {
  return dateTime.format(new Date(value));
}
