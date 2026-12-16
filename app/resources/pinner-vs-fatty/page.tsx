import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./page.module.css";

const TITLE = "Pinner Meaning Weed: Size Words, Nothing More";
const CANONICAL = "https://www.kensingtongreencannabis.com/resources/pinner-vs-fatty";
const DESCRIPTION =
  "A pinner is a very thin joint and a fatty is a thick one: size words, not amounts and not grades.";

const BODY = `# Pinner Meaning Weed: Size Words, Nothing More

Last checked: 2026-12-09

Joints come in sizes, and slang gave every size a name. Here's the pinner meaning weed people use: a "pinner" is a very thin joint. A "fatty" is a thick one. That's the whole difference. They're size words, not amounts and not grades. Kensington Green keeps it careful: what each word means, what it doesn't mean, and how they compare. For adults 19+.

## What is a pinner?

A pinner is a very thin joint, rolled so slim it looks like a sewing pin, which is where the name comes from. Leafly's glossary defines it as a small, thinly rolled joint.

So what is a pinner joint, exactly? The flower is spread thin along the paper. The result is narrow, light and noticeably slimmer than a regular joint.

This is a description of shape. It is not a measurement and not a rating.

## Why do people roll a pinner?

People usually roll a pinner because they only want a small one, they're running low, or they're still learning to roll. Leafly's glossary lists those same practical reasons.

The last one is worth a smile. Leafly notes that most people have rolled a pinner at some point, even without meaning to. A first attempt that comes out thin is a pinner whether you planned it or not.

One practical note: because the flower is spread thin, a pinner has a lot more paper compared to flower than a thicker joint.

## What does fatty mean in weed?

In weed, a fatty is a large, usually wide, joint. Leafly's glossary uses that definition.

So what does fatty mean, weed-wise? Thick. Wider than a regular joint. That's all the word says.

Like "pinner," it describes shape. It doesn't tell you anything about what's inside or how good it is.

## Pinner vs fatty, what's the difference, and which is easier to roll?

The difference is width: a pinner is thin and a fatty is thick, and neither is officially "easier," though many people end up with pinners while learning. It comes down to how much flower you're working with and how even you can pack it.

Here's how the size words line up:

| Word | Shape | In plain terms |
|---|---|---|
| Pinner | Thin | Narrow, more paper compared to flower |
| Regular | Medium | The everyday middle size |
| Fatty | Thick | Wide, more flower to pack evenly |

### How much flower

A pinner takes a small amount. A fatty takes more. That's a practical difference, not a recommendation either way. These are shapes, not doses.

### How it rolls

Thin is forgiving in one way: there's less to pack. Thick asks for an even pack along the whole length, or it can lose its shape. If rolling by hand isn't clicking, rolling machines and pre-rolled cones are common helpers.

### How it burns

Any joint, thin or thick, can burn down one side (people call that canoeing). An even pack helps whatever size you roll.

## Common mix-ups with pinner vs fatty

Size words are simple, but a few mix-ups come up again and again.

### Short is not the same as thin

A short joint isn't a pinner. Leafly's glossary separates joints that are a normal width but short in length from pinners, which are thin. Pinner is about width. Length is a different question.

### Thick is not the same as long

A fatty is about width, too. A long, regular-width joint isn't automatically a fatty. If it's wide, it's a fatty. If it's just long, it's just long.

### Slang tone is not a judgment

"Pinner" sometimes gets said with a grin, like it's a little joke. "Fatty" can get said with a bit of show. That's tone, not information. Neither word tells you anything about the person, the flower or the store. They're descriptions of shape.

## How to use the words in a sentence

A few plain examples:

- "I rolled a pinner" means "I rolled a thin joint."
- "That's a fatty" means "That's a thick joint."
- "Just a regular one" means the middle size.

If someone at the counter uses either word, they're describing shape. Ask a follow-up question if you need more than that.

## What these words do and don't mean

**What they do mean:**

- **Pinner:** a thin joint.
- **Fatty:** a thick joint.
- **Regular:** the middle.

**What they don't mean:**

- Any specific weight or amount.
- Anything about the flower's grade or quality.
- Anything about how much you should use.

This is size vocabulary. Nothing more is hiding in it.

## Pinner vs fatty vs the grade words

A common mix-up: size words and grade words live in different drawers. "Pinner" and "fatty" describe shape. Words like "fire," "dank" or "mids" are about how people talk up or down the flower itself. Our [weed slang glossary](/resources/cannabis-101/weed-slang-glossary) covers those grade and aroma words.

Keep the drawers separate and slang gets a lot easier to follow.

## Pinner meaning weed: quick answers

- **What is a pinner joint?** A very thin joint, named for a sewing pin.
- **What does fatty mean weed-wise?** A large, usually wide joint.
- **Pinner vs fatty?** Thin vs thick. Width, not quality.
- **Is a pinner an amount?** No. It's a shape.

## Size words, sorted

That's the pinner meaning weed people use: thin. A fatty is thick. A regular sits between. None of them is an amount, a dose or a grade. If you want to talk joint words in person, Kensington Green is at 2257 Dundas St W, Toronto, M6R 1X6. Adults 19+ only.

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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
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
  throw new Error("Pinner article H1 does not match the title tag.");
}
if (DESCRIPTION.length > 155) {
  throw new Error("Pinner article meta description is longer than 155 characters.");
}
if (!BODY.includes("Last checked: 2026-12-09")) {
  throw new Error("Pinner article is missing the Last checked line.");
}
const bodyLinks = [...BODY.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)].map((match) => match[1]);
if (bodyLinks.length !== 1 || bodyLinks[0] !== "/resources/cannabis-101/weed-slang-glossary") {
  throw new Error("Pinner article internal links drifted.");
}

export default function PinnerVsFattyPage() {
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
