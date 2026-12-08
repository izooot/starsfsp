export const STAR_PRICE_RUB = 1.4;

export const packages = [50, 100, 250, 500, 1000, 2500].map((amount) => ({
  amount,
  price: amount * STAR_PRICE_RUB,
}));
