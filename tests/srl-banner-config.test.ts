import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  HIDDEN_SRL_BANNER_CONFIG,
  resolveSixRedLeafBannerConfig,
  SRL_DEFAULT_HREF,
  SRL_STORE_IDS,
} from "../app/components/sixRedLeafBannerConfig.ts";

test("SRL banner stays hidden until config explicitly enables this store", () => {
  assert.equal(HIDDEN_SRL_BANNER_CONFIG.visible, false);
  assert.deepEqual(SRL_STORE_IDS, ["KSC", "KSC01", "kensington-green"]);

  assert.equal(resolveSixRedLeafBannerConfig(null).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: false }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: "true" }]).visible, false);
  assert.equal(resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: "KSC" }]).visible, false);
  assert.equal(
    resolveSixRedLeafBannerConfig([{ enabled: true, disabled_stores: ["kensington-green"] }]).visible,
    false,
  );

  const enabled = resolveSixRedLeafBannerConfig([
    {
      enabled: true,
      disabled_stores: [],
      href: " https://sixredleaf.com/custom ",
      desktop_image: " https://cdn.example/desktop.webp ",
      mobile_image: "https://cdn.example/mobile.webp",
    },
  ]);
  assert.equal(enabled.visible, true);
  assert.equal(enabled.href, "https://sixredleaf.com/custom");
  assert.equal(enabled.desktopImage, "https://cdn.example/desktop.webp");
  assert.equal(enabled.mobileImage, "https://cdn.example/mobile.webp");

  const defaults = resolveSixRedLeafBannerConfig([{ enabled: true }]);
  assert.equal(defaults.visible, true);
  assert.equal(defaults.href, SRL_DEFAULT_HREF);
  assert.equal(defaults.desktopImage, null);
  assert.equal(defaults.mobileImage, null);
});

test("SRL banner hook defaults hidden and both placements still use it", () => {
  const hook = readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
  const banner = readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
  assert.match(hook, /HIDDEN_SRL_BANNER_CONFIG/);
  assert.match(hook, /resolveSixRedLeafBannerConfig/);
  assert.doesNotMatch(hook, /visible:\s*true/);
  assert.match(banner, /if \(hideOnTv \|\| !srl\.visible\) return null;/);
  assert.match(readFileSync("app/components/Navbar.tsx", "utf8"), /<SixRedLeafTopBanner \/>/);
  assert.match(readFileSync("app/delivery/DeliveryCatalog.tsx", "utf8"), /<SixRedLeafTopBanner \/>/);
});
