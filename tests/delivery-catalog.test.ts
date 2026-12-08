import assert from "node:assert/strict";
import test from "node:test";
import {
  clearDeliveryLastGood,
  readDeliveryLastGood,
  resolveDeliveryMenu,
  writeDeliveryLastGood,
  type PricedDeliveryProduct,
} from "../app/delivery/deliveryCatalog.ts";

const STORE = "KGR";

function product(id: string): PricedDeliveryProduct {
  return {
    publicProductId: id,
    name: `Flower ${id}`,
    tier: "Exotics",
    images: [],
    priceOptions: [{ price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    versionId: "fl-20261125000032-203af103",
    importedAt: "2026-11-25T00:00:13.239Z",
    products: Array.from({ length: count }, (_, index) => product(String(index + 1))),
    ...extra,
  };
}

const snapshot = [product("snapshot-a"), product("snapshot-b")];

test("a 49-product same-store catalog is the live menu", () => {
  clearDeliveryLastGood();
  const decided = resolveDeliveryMenu({
    status: 200,
    data: catalog(49),
    storeId: STORE,
    snapshot,
    saved: null,
  });
  assert.equal(decided.source, "live");
  assert.equal(decided.products.length, 49);
  assert.equal(decided.saved?.importedAt, "2026-11-25T00:00:13.239Z");
  assert.equal(decided.products[0]?.publicProductId, "1");
});

test("a failed fetch serves the last good menu, else the shipped snapshot", () => {
  clearDeliveryLastGood();
  const live = resolveDeliveryMenu({
    status: 200,
    data: catalog(49),
    storeId: STORE,
    snapshot,
    saved: readDeliveryLastGood(),
  });
  writeDeliveryLastGood(live.saved);
  const failed = resolveDeliveryMenu({
    status: 500,
    data: null,
    storeId: STORE,
    snapshot,
    saved: readDeliveryLastGood(),
  });
  assert.equal(failed.source, "saved");
  assert.equal(failed.products.length, 49);
  assert.equal(failed.products[0]?.publicProductId, "1");
  clearDeliveryLastGood();
  const cold = resolveDeliveryMenu({
    status: 0,
    data: null,
    storeId: STORE,
    snapshot,
    saved: readDeliveryLastGood(),
  });
  assert.equal(cold.source, "snapshot");
  assert.deepEqual(cold.products.map((item) => item.publicProductId), ["snapshot-a", "snapshot-b"]);
});

test("another store, an empty list, and an unpriced row do not replace the menu", () => {
  const live = resolveDeliveryMenu({ status: 200, data: catalog(49), storeId: STORE, snapshot, saved: null });
  const other = resolveDeliveryMenu({
    status: 200,
    data: { ok: true, storeId: "ZZZ99", products: [product("other-store")] },
    storeId: STORE,
    snapshot,
    saved: live.saved,
  });
  assert.equal(other.source, "saved");
  assert.equal(other.products.length, 49);
  const coldOther = resolveDeliveryMenu({
    status: 200,
    data: { ok: true, storeId: "ZZZ99", products: [product("other-store")] },
    storeId: STORE,
    snapshot,
    saved: null,
  });
  assert.equal(coldOther.source, "snapshot");
  const empty = resolveDeliveryMenu({
    status: 200,
    data: { ok: true, storeId: STORE, products: [] },
    storeId: STORE,
    snapshot,
    saved: live.saved,
  });
  assert.equal(empty.source, "saved");
  const unpriced = resolveDeliveryMenu({
    status: 200,
    data: {
      ok: true,
      storeId: STORE,
      products: [product("kept"), { publicProductId: "free", name: "No price", tier: "Budget", images: [], priceOptions: [] }],
    },
    storeId: STORE,
    snapshot,
    saved: null,
  });
  assert.equal(unpriced.source, "live");
  assert.deepEqual(unpriced.products.map((item) => item.publicProductId), ["kept"]);
});
