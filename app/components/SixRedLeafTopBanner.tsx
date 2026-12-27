"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

const BANNER_ALT = "Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)";
const BANNER_ARIA = "SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)";

function isTvBoardPath(pathname: string) {
  return pathname === "/tv" || pathname === "/tv2" || pathname.startsWith("/tv/") || pathname.startsWith("/tv2/");
}

const HEADER_OFFSET_THRESHOLD = 72;
const CONTENT_TOP_GAP = 16;

function isSkippable(el: HTMLElement) {
  const cs = window.getComputedStyle(el);
  return (
    el.tagName === "SCRIPT" ||
    el.tagName === "STYLE" ||
    cs.display === "none" ||
    cs.position === "fixed" ||
    cs.position === "absolute"
  );
}

function nextContentSibling(banner: HTMLElement) {
  let el = banner.nextElementSibling as HTMLElement | null;
  while (el && isSkippable(el)) el = el.nextElementSibling as HTMLElement | null;
  return el;
}

function firstHeaderOffsetBlock(start: HTMLElement) {
  let el: HTMLElement | null = start;
  for (let depth = 0; el && depth < 4; depth += 1) {
    const cs = window.getComputedStyle(el);
    const marginTop = Number.parseFloat(cs.marginTop) || 0;
    const paddingTop = Number.parseFloat(cs.paddingTop) || 0;
    if (marginTop >= HEADER_OFFSET_THRESHOLD || paddingTop >= HEADER_OFFSET_THRESHOLD) return el;
    const children = Array.from(el.children) as HTMLElement[];
    const child = children.find((node) => node instanceof HTMLElement && !isSkippable(node));
    if (!child) return el;
    el = child;
  }
  return el;
}

function collapseFollowingHeaderOffset(banner: HTMLElement) {
  const start = nextContentSibling(banner);
  if (!start) return null;
  const target = firstHeaderOffsetBlock(start);
  if (!target) return null;
  const cs = window.getComputedStyle(target);
  const marginTop = Number.parseFloat(cs.marginTop) || 0;
  const paddingTop = Number.parseFloat(cs.paddingTop) || 0;
  const previous = {
    el: target,
    marginTop: target.style.getPropertyValue("margin-top"),
    marginPriority: target.style.getPropertyPriority("margin-top"),
    paddingTop: target.style.getPropertyValue("padding-top"),
    paddingPriority: target.style.getPropertyPriority("padding-top"),
  };
  const collapseMargin = marginTop >= HEADER_OFFSET_THRESHOLD;
  const collapsePadding = paddingTop >= HEADER_OFFSET_THRESHOLD;
  if (!collapseMargin && !collapsePadding) return null;
  if (collapseMargin) target.style.setProperty("margin-top", "0px", "important");
  if (collapsePadding) target.style.setProperty("padding-top", `${CONTENT_TOP_GAP}px`, "important");
  return previous;
}

function restoreCollapsedOffset(collapsed: ReturnType<typeof collapseFollowingHeaderOffset>) {
  if (!collapsed) return;
  if (collapsed.marginTop) collapsed.el.style.setProperty("margin-top", collapsed.marginTop, collapsed.marginPriority);
  else collapsed.el.style.removeProperty("margin-top");
  if (collapsed.paddingTop) collapsed.el.style.setProperty("padding-top", collapsed.paddingTop, collapsed.paddingPriority);
  else collapsed.el.style.removeProperty("padding-top");
}

export default function SixRedLeafTopBanner() {
  const srl = useSixRedLeafBannerConfig();
  const pathname = usePathname() || "/";
  const hideOnTv = isTvBoardPath(pathname);
  const bannerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (hideOnTv || !srl.visible) return;
    const banner = bannerRef.current;
    const nav = document.getElementById("main-nav");
    if (!banner) return;
    if (!nav) {
      const collapsed = collapseFollowingHeaderOffset(banner);
      return () => restoreCollapsedOffset(collapsed);
    }

    let frame = 0;
    const applyClearance = () => {
      const navCs = window.getComputedStyle(nav);
      const current = Number.parseFloat(window.getComputedStyle(banner).marginTop) || 0;
      const added = Number(banner.dataset.pinnedClearance || 0);
      const base = current - added;
      if (navCs.position !== "fixed") {
        if (banner.dataset.pinnedClearance) {
          banner.style.marginTop = "";
          delete banner.dataset.pinnedClearance;
        }
        return;
      }
      const flowTopDoc = banner.getBoundingClientRect().top + window.scrollY - added;
      const need = Math.min(400, Math.max(0, Math.ceil(nav.getBoundingClientRect().bottom - flowTopDoc)));
      if (need === added) return;
      banner.dataset.pinnedClearance = String(need);
      banner.style.marginTop = need ? `${base + need}px` : "";
    };

    const scheduleClearance = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(applyClearance);
    };

    applyClearance();
    const collapsed = collapseFollowingHeaderOffset(banner);
    const resizeObserver = new ResizeObserver(scheduleClearance);
    resizeObserver.observe(nav);
    window.addEventListener("resize", scheduleClearance);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleClearance);
      restoreCollapsedOffset(collapsed);
    };
  }, [hideOnTv, pathname, srl.visible]);

  if (hideOnTv || !srl.visible) return null;

  return (
    <aside
      ref={bannerRef}
      className={styles.wrap}
      data-sixredleaf-top-banner=""
      data-nav-clearance-self=""
      aria-label="Sponsored"
    >
      <a
        className={styles.link}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label={BANNER_ARIA}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.desktop}
          src={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
          alt={BANNER_ALT}
          width={1440}
          height={480}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.mobile}
          src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
          alt={BANNER_ALT}
          width={800}
          height={800}
        />
      </a>
    </aside>
  );
}
