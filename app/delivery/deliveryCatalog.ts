export const DELIVERY_STORE_ID = "KGR";

export type PricedDeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  images: string[];
  priceOptions: { price: number }[];
};

export type DeliveryMenuSnapshot<T extends PricedDeliveryProduct = PricedDeliveryProduct> = {
  products: T[];
  importedAt: string;
};

export type DeliveryMenuSource = "live" | "saved" | "snapshot";

export type ResolvedDeliveryMenu<T extends PricedDeliveryProduct = PricedDeliveryProduct> = {
  products: T[];
  saved: DeliveryMenuSnapshot<T> | null;
  source: DeliveryMenuSource;
};

const memory = globalThis as typeof globalThis & {
  __kgrDeliveryLastGood?: DeliveryMenuSnapshot;
};

/**
 * A non-empty, priced catalog for this store is the menu.
 * A 50-product floor rejected the live 49-product catalog.
 * A failed or unusable payload keeps the last good menu, then the shipped snapshot.
 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object";
}

export function isPricedDeliveryProduct(value: unknown): value is PricedDeliveryProduct {
  if (!isRecord(value)) return false;
  const priceOptions = value.priceOptions;
  const priced = Array.isArray(priceOptions) && priceOptions.some((option) => {
    if (!isRecord(option)) return false;
    const price = Number(option.price);
    return Number.isFinite(price) && price > 0;
  });
  return typeof value.publicProductId === "string"
    && value.publicProductId.length > 0
    && typeof value.name === "string"
    && value.name.trim().length > 0
    && typeof value.tier === "string"
    && value.tier.length > 0
    && Array.isArray(value.images)
    && priced;
}

export function readDeliveryLastGood<T extends PricedDeliveryProduct = PricedDeliveryProduct>(): DeliveryMenuSnapshot<T> | null {
  const saved = memory.__kgrDeliveryLastGood as DeliveryMenuSnapshot<T> | undefined;
  return saved && saved.products.length > 0 ? saved : null;
}

export function writeDeliveryLastGood<T extends PricedDeliveryProduct>(saved: DeliveryMenuSnapshot<T> | null) {
  if (saved && saved.products.length > 0) memory.__kgrDeliveryLastGood = saved;
}

export function clearDeliveryLastGood() {
  delete memory.__kgrDeliveryLastGood;
}

function fallback<T extends PricedDeliveryProduct>(
  snapshot: T[],
  saved: DeliveryMenuSnapshot<T> | null,
): ResolvedDeliveryMenu<T> {
  if (saved && saved.products.length > 0) {
    return { products: saved.products, saved, source: "saved" };
  }
  return { products: snapshot, saved: null, source: "snapshot" };
}

export function resolveDeliveryMenu<T extends PricedDeliveryProduct>(input: {
  status: number;
  data: Record<string, unknown> | null;
  storeId: string;
  snapshot: T[];
  saved: DeliveryMenuSnapshot<T> | null;
}): ResolvedDeliveryMenu<T> {
  const { status, data, storeId, snapshot, saved } = input;
  if (!data) return fallback(snapshot, saved);
  if (data.code === "STORE_NOT_FOUND") return fallback(snapshot, saved);
  if (status < 200 || status >= 300 || data.ok === false) return fallback(snapshot, saved);
  if (data.storeId !== storeId) return fallback(snapshot, saved);
  const products = (Array.isArray(data.products) ? data.products : []).filter(isPricedDeliveryProduct) as T[];
  if (products.length === 0) return fallback(snapshot, saved);
  const next: DeliveryMenuSnapshot<T> = { products, importedAt: String(data.importedAt || "") };
  return { products, saved: next, source: "live" };
}
