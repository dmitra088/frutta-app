const CURRENCY_SYMBOL = '$';

export function formatPrice(value: number) {
  return Number.isInteger(value)
    ? `${CURRENCY_SYMBOL}${value}`
    : `${CURRENCY_SYMBOL}${value.toFixed(2)}`;
}

export function formatAmount(value: number) {
  return `${CURRENCY_SYMBOL}${value.toFixed(2)}`;
}

export function roundCurrency(value: number) {
  return Math.round(value * 100) / 100;
}
