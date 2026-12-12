/**
 * Camada de dados do site.
 *
 * Hoje lê arquivos JSON locais (copiados manualmente do InstaDelivery).
 * Para integrar uma API autorizada no futuro, troque apenas a implementação
 * destas funções: os componentes não sabem de onde os dados vêm.
 */
import storeJson from '../data/store.json';
import menuJson from '../data/menu.json';
import reviewsJson from '../data/reviews.json';
import { menuSchema, reviewsSchema, storeSchema, type ProductData } from './schemas';

export type Product = ProductData & {
  /** Preço "de" só é exibido quando é realmente maior que o preço atual. */
  discount: { from: number; percent: number } | null;
  categoryId: string;
};

const store = storeSchema.parse(storeJson);
const menu = menuSchema.parse(menuJson);
const reviews = reviewsSchema.parse(reviewsJson);

function enrich(p: ProductData, categoryId: string): Product {
  const valid = p.compareAtPrice !== null && p.compareAtPrice > p.price;
  if (p.compareAtPrice !== null && !valid) {
    console.warn(
      `[menu] "${p.name}" tem preço "de" (${p.compareAtPrice}) menor ou igual ao preço atual (${p.price}). Promoção não será exibida.`,
    );
  }
  return {
    ...p,
    categoryId,
    discount: valid
      ? { from: p.compareAtPrice!, percent: Math.round((1 - p.price / p.compareAtPrice!) * 100) }
      : null,
  };
}

const categories = menu.categories.map((c) => ({
  ...c,
  items: c.items.map((i) => enrich(i, c.id)),
}));

export type MenuCategory = (typeof categories)[number];

export const getStore = () => store;
export const getMenuMeta = () => ({ source: menu.source, updatedAt: menu.updatedAt });
export const getCategories = () => categories;
export const getMenuCategories = () => categories.filter((c) => c.role === 'menu');
export const getBestSellers = () => categories.filter((c) => c.role === 'bestSellers').flatMap((c) => c.items);

/** Promoções: a categoria oficial de promoção + combos com desconto real. */
export const getPromotions = (limit = 6) => {
  const promoCategory = categories.filter((c) => c.role === 'promo').flatMap((c) => c.items);
  const discountedCombos = categories
    .filter((c) => c.id.startsWith('combos'))
    .flatMap((c) => c.items)
    .filter((i) => i.discount);
  return [...promoCategory, ...discountedCombos].slice(0, limit);
};

export const getReviews = () => reviews;
