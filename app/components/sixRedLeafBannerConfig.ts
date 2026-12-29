export const SRL_STORE_IDS: string[] = ["KSC", "KSC01", "kensington-green"];

export const SRL_DEFAULT_HREF = "https://sixredleaf.com/delivery";

export type SixRedLeafBannerConfig = {
  visible: boolean;
  href: string;
  desktopImage: string | null;
  mobileImage: string | null;
};

export const HIDDEN_SRL_BANNER_CONFIG: SixRedLeafBannerConfig = {
  visible: false,
  href: SRL_DEFAULT_HREF,
  desktopImage: null,
  mobileImage: null,
};

function nonEmpty(v: unknown): string | null {
  return typeof v === "string" && v.trim() !== "" ? v.trim() : null;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function resolveSixRedLeafBannerConfig(
  rows: unknown,
  storeIds: string[] = SRL_STORE_IDS,
): SixRedLeafBannerConfig {
  if (!Array.isArray(rows) || rows.length === 0) return HIDDEN_SRL_BANNER_CONFIG;

  const row = rows[0];
  if (!isRecord(row) || typeof row.enabled !== "boolean") return HIDDEN_SRL_BANNER_CONFIG;
  if (row.disabled_stores != null && !Array.isArray(row.disabled_stores)) {
    return HIDDEN_SRL_BANNER_CONFIG;
  }

  const href = nonEmpty(row.href) ?? SRL_DEFAULT_HREF;
  const desktopImage = nonEmpty(row.desktop_image);
  const mobileImage = nonEmpty(row.mobile_image);

  if (row.enabled !== true) {
    return { visible: false, href, desktopImage, mobileImage };
  }

  const mine = new Set(storeIds.map((s) => s.trim().toLowerCase()).filter(Boolean));
  const disabled = Array.isArray(row.disabled_stores)
    ? row.disabled_stores.map((s) => String(s).trim().toLowerCase())
    : [];
  const offForThisStore = disabled.some((s) => mine.has(s));

  return {
    visible: !offForThisStore,
    href,
    desktopImage,
    mobileImage,
  };
}
