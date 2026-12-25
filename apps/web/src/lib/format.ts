import type { DateString, Decimal } from '@/types';

const LOCALE = 'en-US';
const CURRENCY = 'USD';

const money = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY });
// UTC keeps a YYYY-MM-DD value on the same calendar day in every timezone.
const date = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeZone: 'UTC' });

export function formatMoney(amount: Decimal): string {
  return money.format(Number(amount));
}

export function formatDate(value: DateString): string {
  return date.format(new Date(value));
}
