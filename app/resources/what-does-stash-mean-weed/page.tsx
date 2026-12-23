import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./page.module.css";

const TITLE = "Stash Meaning Weed: Your Supply, Your Box, and the Word That Covers Both";
const CANONICAL = "https://www.kensingtongreencannabis.com/resources/what-does-stash-mean-weed";
const DESCRIPTION =
  "Your stash is simply the cannabis you have at home, and the same word also covers where you keep it.";

const BODY = `# Stash Meaning Weed: Your Supply, Your Box, and the Word That Covers Both

Last checked: 2026-12-16

"How's the stash looking?" It's about as casual as weed talk gets, and the answer usually involves a glance at a jar on a shelf. But what is the stash, exactly? The flower? The jar? Both? Here's the stash meaning weed folks actually use: your "stash" is simply the cannabis you have at home, and the same word also covers where you keep it, as in a stash jar or a stash box. One word, two jobs. Kensington Green sorts out which is which, and what the word does and doesn't mean. Adults 19+ only.

## What does "stash" mean?

"Stash" means your personal supply of cannabis, and it can also mean the container or spot where you keep that supply. Context tells you which one someone means.

Two meanings, side by side:

| Meaning | Example | What it refers to |
|---|---|---|
| The supply | "My stash is running low." | The flower you have at home |
| The container | "It's in the stash box." | The thing that holds it |

This is a "both, not either" word. Someone saying "check the stash" might mean the flower or the box, and nobody gets it wrong because usually they're in the same place.

What "stash" is not:

- **Not an amount.** It doesn't mean any particular quantity.
- **Not a product type.** It's not a strain, a format or a grade.
- **Not a store word.** You won't see it on a label.
- **Not a secret.** In everyday weed talk, it's just "the stuff I have at home."

## What is a stash, and where did the word come from?

A stash is a personal supply kept at home, and the word itself is old slang that dates back more than two centuries.

Etymonline, the online etymology dictionary, gives the timeline:

| Year | What the record says |
|---|---|
| 1797 | "Stash" first shows up as a verb, in old underworld slang |
| 1914 | The noun shows up: a hoard or collection of things put away |
| By 1942 | The specific sense of a "personal supply" is recorded |

Where did the word itself come from? Etymonline calls it a word of unknown origin, perhaps suggested by "stow" and "cache." That's a "perhaps," and we'll leave it as one.

So when you ask what is a stash today, the answer is short and friendly: it's your supply. The history is just a bonus.

## A short list of stash words

The word has picked up a few companions. One line each:

- **Stash jar.** A jar used to keep flower at home, often glass with a tight lid.
- **Stash box.** A box that holds flower plus the small tools that go with it.
- **Stash spot.** Just the place in your home where the jar or box lives, like a cupboard shelf.
- **Stash (verb).** To put something away for later: "I stashed it in the cupboard."

For more weed words, our [weed slang glossary](/resources/cannabis-101/weed-slang-glossary) covers the basics.

## What's a stash box, and what should you keep in it?

A stash box is a container that keeps your flower and the small accessories that go with it together in one place, and what you keep in it should be tidy, labelled and limited to what you actually use.

The stash box meaning is simple: it's an organizer. Think of it as a toolkit, not a vault.

Yes/no checklist for a tidy stash box:

- **Is the flower still in a closed container inside the box?** Yes is the answer you want.
- **Is the original label kept with it?** Yes. You'll want the lot number and packaging date later.
- **Are the tools clean?** Grinder, papers, a small brush. Clean ones only.
- **Is anything in there you don't use?** If yes, clear it out.
- **Is the box kept out of sight and reach of children and pets?** Health Canada says to keep cannabis out of sight and reach of children and pets. Always yes.

What it's not:

- **Not a storage solution on its own.** The flower inside still needs a closed container, kept cool and dark.
- **Not a place to mix everything together.** One product per container keeps the labels honest.
- **Not something to leave out on the coffee table.**

## Keeping a stash organized

A stash that's organized is easier to manage. Short version:

1. **Label everything.** Keep the original package or its label near each jar.
2. **One product per container.** Mixing two makes both labels wrong.
3. **Cool, dark and closed.** Same rules for any flower.
4. **Clean as you go.** Old crumbs and dust don't belong in a fresh jar.

Curious about how flower is cured before it ever reaches your jar? Our [curing terms glossary](/resources/cannabis-curing-terms-glossary) explains the vocabulary.

## What does stash mean in slang today?

In slang today, "stash" still means your personal supply, said casually and usually with a bit of affection. It's neutral, everyday and old enough that nobody thinks twice about it.

## Quick answers on the stash meaning weed slang carries

- **Stash meaning weed, in one line?** Your supply at home, or the container that holds it.
- **What is a stash box?** A container that keeps flower and small tools together.
- **What does stash mean slang-wise?** "My supply."
- **Is "stash" a new word?** No. Etymonline dates it to 1797.

## Ask us on Dundas West

That's the stash meaning weed talk runs on: your supply, your box, and a word with a long history. Have questions about keeping things tidy and labelled? Visit Kensington Green at 2257 Dundas St W, Toronto, M6R 1X6. Adults 19+ only.

Bring government-issued photo ID.
`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  robots: "index,follow",
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "article",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  mainEntityOfPage: CANONICAL,
  url: CANONICAL,
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  author: { "@type": "Organization", name: "Kensington Green" },
  publisher: { "@type": "Organization", name: "Kensington Green" },
};

type Block =
  | { type: "h"; level: number; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

function splitCells(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isSeparator(cells: string[]): boolean {
  return cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    if (heading) {
      blocks.push({ type: "h", level: heading[1].length, text: heading[2] });
      index += 1;
      continue;
    }
    if (line.trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        tableLines.push(lines[index]);
        index += 1;
      }
      const parsed = tableLines.map(splitCells);
      const headers = parsed[0] ?? [];
      const rows = parsed.slice(1).filter((row) => !isSeparator(row));
      blocks.push({ type: "table", headers, rows });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^[-*]\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }
    blocks.push({ type: "p", text: line.trim() });
    index += 1;
  }
  return blocks;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
  let last = 0;
  let matchIndex = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(<strong key={`${keyPrefix}-s-${matchIndex}`}>{token.slice(2, -2)}</strong>);
    } else {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
      const href = link?.[2] ?? "";
      const label = link?.[1] ?? "";
      if (href.startsWith("/") && !href.startsWith("//")) {
        nodes.push(
          <Link key={`${keyPrefix}-a-${matchIndex}`} href={href}>
            {label}
          </Link>,
        );
      } else {
        nodes.push(token);
      }
    }
    last = start + token.length;
    matchIndex += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function ArticleBody({ markdown }: { markdown: string }) {
  const blocks = parseBlocks(markdown);
  return blocks.map((block, index) => {
    const key = `b-${index}`;
    if (block.type === "h") {
      const Tag = `h${block.level}` as "h1" | "h2" | "h3" | "h4";
      return <Tag key={key}>{renderInline(block.text, key)}</Tag>;
    }
    if (block.type === "ul") {
      return (
        <ul key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ul>
      );
    }
    if (block.type === "ol") {
      return (
        <ol key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
          ))}
        </ol>
      );
    }
    if (block.type === "table") {
      return (
        <div key={key} className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                {block.headers.map((header, headerIndex) => (
                  <th key={`${key}-h-${headerIndex}`}>{renderInline(header, `${key}-h-${headerIndex}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${key}-r-${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${key}-c-${rowIndex}-${cellIndex}`}>{renderInline(cell, `${key}-c-${rowIndex}-${cellIndex}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    return <p key={key}>{renderInline(block.text, key)}</p>;
  });
}

const blocks = parseBlocks(BODY);
const renderedH1 = blocks.find((block): block is Extract<Block, { type: "h" }> => block.type === "h" && block.level === 1);
if (!renderedH1 || renderedH1.text !== TITLE) {
  throw new Error("Stash article H1 does not match the title tag.");
}
if (DESCRIPTION.length > 155) {
  throw new Error("Stash article meta description is longer than 155 characters.");
}
if (!BODY.includes("Last checked: 2026-12-16")) {
  throw new Error("Stash article is missing the Last checked line.");
}
const bodyLinks = [...BODY.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((match) => match[1]);
if (
  bodyLinks.length !== 2 ||
  bodyLinks[0] !== "/resources/cannabis-101/weed-slang-glossary" ||
  bodyLinks[1] !== "/resources/cannabis-curing-terms-glossary"
) {
  throw new Error("Stash article internal links drifted.");
}
if (BODY.includes("3.5") || DESCRIPTION.includes("3.5") || TITLE.includes("3.5")) {
  throw new Error("Stash article must not contain the string 3.5.");
}

export default function WhatDoesStashMeanWeedPage() {
  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <article className={styles.article}>
        <ArticleBody markdown={BODY} />
      </article>
      <Footer />
    </main>
  );
}
