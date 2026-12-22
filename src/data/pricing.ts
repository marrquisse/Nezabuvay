import { flagMaterials, portraitPrices, restorationPrices } from './atelier';
import { startingAmount } from './packages';
import { routes } from './site';

const lowest = (values: (number | null)[]) => Math.min(...values.filter((value): value is number => value !== null));

/* Starting prices derived from the price lists, so every "від …" on the site stays in sync with the data */
export const startingPrices: Record<string, { amount: number; unit?: string }> = {
  [routes.burial]: { amount: startingAmount(routes.burial) },
  [routes.cremation]: { amount: startingAmount(routes.cremation) },
  [routes.restoration]: { amount: lowest(restorationPrices.map(item => item.amount)), unit: 'за знімок' },
  [routes.portrait]: { amount: lowest(portraitPrices.map(item => item.amount)), unit: 'за комплект' },
  [routes.flags]: { amount: lowest(flagMaterials.flatMap(item => item.prices.flatMap(row => [row[0], row[2]]))), unit: 'за прапор' },
};
