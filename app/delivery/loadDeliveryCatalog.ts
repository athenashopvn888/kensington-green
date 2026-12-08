import menu from "./delivery-menu.json";
import {
  DELIVERY_STORE_ID,
  readDeliveryLastGood,
  resolveDeliveryMenu,
  writeDeliveryLastGood,
  type PricedDeliveryProduct,
} from "./deliveryCatalog";

type MenuProduct = (typeof menu.products)[number] & PricedDeliveryProduct;

/** Server menu: live catalog, else the last good menu in this process, else the shipped snapshot. */
export async function loadDeliveryCatalog(): Promise<MenuProduct[]> {
  const snapshot = menu.products as MenuProduct[];
  let status = 0;
  let data: Record<string, unknown> | null = null;
  try {
    const response = await fetch(
      `https://milestone-1-demo.vercel.app/api/catalog?store=${encodeURIComponent(DELIVERY_STORE_ID)}`,
      { next: { revalidate: 300 }, signal: AbortSignal.timeout(15000) },
    );
    status = response.status;
    try {
      data = JSON.parse(await response.text()) as Record<string, unknown>;
    } catch {
      data = null;
    }
  } catch {
    status = 0;
    data = null;
  }
  const decided = resolveDeliveryMenu({
    status,
    data,
    storeId: DELIVERY_STORE_ID,
    snapshot,
    saved: readDeliveryLastGood<MenuProduct>(),
  });
  if (decided.source === "live" && decided.saved) writeDeliveryLastGood(decided.saved);
  return decided.products;
}
