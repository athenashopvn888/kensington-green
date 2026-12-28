import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CigaretteSeasonalNotice from "../components/CigaretteSeasonalNotice";
import SafeImage from "../components/SafeImage";
import JsonLd from "../components/JsonLd";
import { getLiveMenu } from "../lib/liveMenu";
import { getItemPriceDisplay } from "../lib/itemPricing";
import { getCigaretteSnapshot, toPublicCigaretteState } from "../lib/cigaretteFeed";
import { isHiddenCigaretteProduct } from "../lib/showCigarettes";
import { STORE_NAP } from "../lib/storeNap";
import styles from "./page.module.css";

const PATH = "/native-cigarettes-dundas-west";
const PAGE_URL = `${STORE_NAP.origin}${PATH}`;
const TITLE = "Native Cigarettes & Native Smokes Dundas West | Kensington Green Cannabis";
const DESCRIPTION =
  "Native cigarettes and Native smokes at Kensington Green Cannabis, 2257 Dundas St W, Toronto. Sealed packs and cartons for adults 19+. Open 24 hours daily.";

const FAQS = [
  {
    q: "Where can I buy Native cigarettes and Native smokes on Dundas West?",
    a: "Kensington Green Cannabis sells Native cigarettes and Native smokes at 2257 Dundas St W, Toronto, ON M6R 1X6, on Dundas West. Adults 19+ need valid government photo ID.",
  },
  {
    q: "Does Kensington Green sell loose or single cigarettes?",
    a: "No. Cigarettes are sold strictly as sealed packs and cartons. Loose or single cigarettes are not sold.",
  },
  {
    q: "Is the Dundas West counter open 24 hours for packs and cartons?",
    a: "Yes. The walk-in at 2257 Dundas St W is open 24 hours daily. Bring valid government photo ID showing you are 19 or older.",
  },
  {
    q: "Where do live cigarette prices and availability come from?",
    a: "Product names and prices on this page come from the store live menu. A listed pack or carton is a browsing aid, not a stock promise. Check the card, open /items/cigarettes, or call +1 (289) 514-9520.",
  },
  {
    q: "Can I walk in or pick up cigarette packs on Dundas West?",
    a: "Walk-in and pickup are at the 24-hour counter at 2257 Dundas St W. Neighbourhood cannabis delivery is a separate service posted as 10:00 a.m. to 10:00 p.m. This page covers the Dundas West walk-in for sealed packs and cartons.",
  },
] as const;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

function isCigaretteCategory(category: string): boolean {
  const value = category.trim().toUpperCase();
  return value === "CIGARETTE" || value === "CIGARETTES";
}

export default async function NativeCigarettesDundasWestPage() {
  const showCigarettes = toPublicCigaretteState(await getCigaretteSnapshot()).web;
  const { items } = await getLiveMenu();
  const cigarettes = showCigarettes
    ? items.filter(
        (item) => isCigaretteCategory(String(item.category || "")) && !isHiddenCigaretteProduct(item, true),
      )
    : [];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: STORE_NAP.origin },
          { "@type": "ListItem", position: 2, name: "Native Cigarettes Dundas West", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Navbar />
      <CigaretteSeasonalNotice sticky />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Native Cigarettes Dundas West</span>
            </nav>
            <p className={styles.eyebrow}>Dundas West · Packs and cartons · Adults 19+</p>
            <h1 className={styles.heroTitle}>Native Cigarettes & Native Smokes on Dundas West</h1>
            <p className={styles.heroLead}>
              Kensington Green Cannabis at 2257 Dundas St W in Dundas West, Toronto, sells Native
              cigarettes and Native smokes as sealed packs and cartons. The walk-in is open 24 hours
              daily. Adults 19+ need valid government photo ID. Loose or single cigarettes are not sold.
            </p>
          </div>
        </section>

        <div className={styles.content}>
          <section className={styles.section} aria-labelledby="live-cigarette-grid-heading">
            <h2 id="live-cigarette-grid-heading">Live cigarette menu</h2>
            <p>
              These cards come from the current Kensington Green cigarette category. Open a card for
              the listed name and price. Packs and cartons only.
            </p>
            {cigarettes.length > 0 ? (
              <div className={styles.grid}>
                {cigarettes.map((item) => {
                  const itemPrice = getItemPriceDisplay(item.price, item.sku);
                  return (
                    <Link key={item.sku || item.slug} href={`/item/${item.slug}`} className={styles.card}>
                      <span className={styles.cardMedia}>
                        {item.image ? (
                          <SafeImage src={item.image} alt={item.name} loading="lazy" className={styles.cardImg} />
                        ) : (
                          item.name.slice(0, 1)
                        )}
                      </span>
                      <span className={styles.cardBody}>
                        <strong className={styles.cardName}>{item.name}</strong>
                        <span className={styles.cardPrice}>
                          {itemPrice.display || "See live menu"}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className={styles.fallback}>
                The live cigarette menu is empty or unavailable right now.{" "}
                <Link href="/items/cigarettes">Check the cigarette category</Link>.
              </p>
            )}
          </section>

          <section className={styles.section} aria-labelledby="packs-cartons-heading">
            <h2 id="packs-cartons-heading">Packs & cartons + local visit details</h2>
            <p>
              Kensington Green Cannabis sells sealed cigarette packs and cartons only. Loose or single
              cigarettes are not sold. Confirm the current pack or carton listing on the live menu
              before you travel.
            </p>
            <div className={styles.napCard}>
              <strong>Dundas West counter</strong>
              <p>Kensington Green Cannabis</p>
              <p>2257 Dundas St W, Toronto, ON M6R 1X6</p>
              <p>Open 24 hours daily</p>
              <p>
                Phone: <a href={`tel:${STORE_NAP.phoneIntl}`}>{STORE_NAP.phoneDisplay}</a>
              </p>
              <p>
                Walk-in and pickup are at this Dundas West door. Neighbourhood cannabis delivery is a
                separate service from 10:00 a.m. to 10:00 p.m. Adults 19+ with valid government photo ID.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="related-links-heading">
            <h2 id="related-links-heading">Related cigarette pages</h2>
            <p>
              Use the cigarette category for the current board, and the Native smokes price notes when
              you want the longer terminology guide.
            </p>
            <div className={styles.related}>
              <Link href="/items/cigarettes">Cigarette category</Link>
              <Link href="/resources/native-smokes-prices">Native smokes prices</Link>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="dundas-west-cigarette-faq">
            <h2 id="dundas-west-cigarette-faq">Dundas West cigarette questions</h2>
            {FAQS.map((faq) => (
              <details key={faq.q} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>{faq.q}</summary>
                <p className={styles.faqAnswer}>{faq.a}</p>
              </details>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
