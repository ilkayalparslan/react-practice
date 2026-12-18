import { currency } from '../data/data';

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency,
  maximumFractionDigits: 0,
});

export function formatPrice(amount) {
  return priceFormatter.format(amount);
}
