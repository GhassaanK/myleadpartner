import { parse, type HTMLElement, type Node } from "node-html-parser";

/**
 * Converts the simple HTML the site used before Sanity (headings, paragraphs, lists, quotes,
 * bold, italic, links) into Sanity rich text. Used once by the content import.
 */

type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type MarkDef = { _type: "link"; _key: string; href: string };
export type Block = {
  _type: "block";
  _key: string;
  style: string;
  children: Span[];
  markDefs: MarkDef[];
  listItem?: "bullet" | "number";
  level?: number;
};

let counter = 0;
const key = () => `k${Date.now().toString(36)}${(counter++).toString(36)}`;

const decode = (s: string) =>
  s
    .replace(/&ldquo;|&rdquo;/g, (m) => (m === "&ldquo;" ? "“" : "”"))
    .replace(/&lsquo;|&rsquo;/g, (m) => (m === "&lsquo;" ? "‘" : "’"))
    .replace(/&uuml;/g, "ü")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

function inline(node: Node, marks: string[], defs: MarkDef[], out: Span[]) {
  if (node.nodeType === 3) {
    const text = decode(node.rawText.replace(/\s+/g, " "));
    if (text) out.push({ _type: "span", _key: key(), text, marks });
    return;
  }
  const el = node as HTMLElement;
  const tag = el.tagName?.toLowerCase();
  let next = marks;
  if (tag === "strong" || tag === "b") next = [...marks, "strong"];
  else if (tag === "em" || tag === "i") next = [...marks, "em"];
  else if (tag === "a") {
    const def: MarkDef = { _type: "link", _key: key(), href: el.getAttribute("href") || "#" };
    defs.push(def);
    next = [...marks, def._key];
  } else if (tag === "br") {
    out.push({ _type: "span", _key: key(), text: "\n", marks });
    return;
  }
  el.childNodes.forEach((c) => inline(c, next, defs, out));
}

function block(el: HTMLElement, style: string, list?: "bullet" | "number"): Block | null {
  const defs: MarkDef[] = [];
  const children: Span[] = [];
  el.childNodes.forEach((c) => inline(c, [], defs, children));
  // Trim the edges of the block
  if (children.length) {
    children[0].text = children[0].text.replace(/^\s+/, "");
    children[children.length - 1].text = children[children.length - 1].text.replace(/\s+$/, "");
  }
  const kept = children.filter((c) => c.text.length);
  if (!kept.length) return null;
  return {
    _type: "block",
    _key: key(),
    style,
    children: kept,
    markDefs: defs,
    ...(list ? { listItem: list, level: 1 } : {}),
  };
}

export function htmlToBlocks(html: string): Block[] {
  const root = parse(html);
  const blocks: Block[] = [];
  root.childNodes.forEach((node) => {
    if (node.nodeType === 3) {
      const text = node.rawText.trim();
      if (text) {
        const b = block(parse(`<p>${text}</p>`).firstChild as HTMLElement, "normal");
        if (b) blocks.push(b);
      }
      return;
    }
    const el = node as HTMLElement;
    const tag = el.tagName?.toLowerCase();
    if (tag === "h1" || tag === "h2") blocks.push(...[block(el, "h2")].filter(Boolean) as Block[]);
    else if (tag === "h3" || tag === "h4") blocks.push(...[block(el, "h3")].filter(Boolean) as Block[]);
    else if (tag === "blockquote") blocks.push(...[block(el, "blockquote")].filter(Boolean) as Block[]);
    else if (tag === "ul" || tag === "ol")
      el.querySelectorAll("li").forEach((li) => {
        const b = block(li, "normal", tag === "ul" ? "bullet" : "number");
        if (b) blocks.push(b);
      });
    else if (tag) {
      const b = block(el, "normal");
      if (b) blocks.push(b);
    }
  });
  return blocks;
}
