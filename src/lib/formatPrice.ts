import { CurrencyEnum } from '@/types';

export function formatPrice(
  price: number | string,
  currency: CurrencyEnum = CurrencyEnum.USD,
) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(Number(price));

  return formattedPrice;
}
