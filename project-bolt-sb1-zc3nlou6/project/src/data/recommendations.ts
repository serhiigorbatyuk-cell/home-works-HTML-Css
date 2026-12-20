import { getKits } from '@/data/fishing';
import { getProducts } from '@/data/products';
import type { Product } from '@/data/products';
import type { LanguageCode } from '@/data/translations';

/** Products that appear in the same ready kit are natural companions. */
const pairCounts = (() => {
  const counts = new Map<string, number>();
  for (const kit of getKits('en')) {
    const ids = kit.items.map((item) => item.productId);
    for (const first of ids) {
      for (const second of ids) {
        if (first === second) continue;
        const key = `${first}|${second}`;
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
  }
  return counts;
})();

const defaultAnchor = 'river-pro-240';

/**
 * Complementary products for a set of seed products (cart, favorites or a product page).
 * Kits define proven pairings; different categories and shared target fish add extra weight.
 */
export function getRecommendations(
  language: LanguageCode,
  seedIds: string[],
  excludeIds: string[] = seedIds,
  limit = 4,
): Product[] {
  const products = getProducts(language);
  const productById = new Map(products.map((product) => [product.id, product]));
  const validSeeds = seedIds.filter((id) => productById.has(id));
  const anchors = validSeeds.length ? validSeeds : [defaultAnchor];
  const excluded = new Set([...seedIds, ...excludeIds, ...anchors]);

  const seedProducts = anchors
    .map((id) => productById.get(id))
    .filter((product): product is Product => Boolean(product));
  const seedCategories = new Set(seedProducts.map((product) => product.categoryId));
  const seedFish = new Set(seedProducts.flatMap((product) => product.fishIds));

  const scored = products
    .filter((product) => !excluded.has(product.id))
    .map((product) => {
      let score = product.rating;
      for (const anchor of anchors) {
        score += (pairCounts.get(`${anchor}|${product.id}`) ?? 0) * 7;
      }
      if (!seedCategories.has(product.categoryId)) score += 2.5;
      if (product.fishIds.some((fishId) => seedFish.has(fishId))) score += 1.5;
      return { product, score };
    })
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating);

  return scored.slice(0, limit).map((entry) => entry.product);
}
