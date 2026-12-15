import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview images (WhatsApp, LinkedIn, Slack, X). 1200x630 is the size every platform expects.
export const ogSize = { width: 1200, height: 630 };


/**
 * Brand preview card: logo, a large headline with one serif italic word, and the site address.
 * title is [before, serifWord, after], the same shape the service pages use.
 */
export async function ogImage({ title, footer }: { title: [string, string, string]; footer?: string }) {
  const [regular, medium, serif, logo] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/og/figtree-latin-400-normal.woff")),
    readFile(join(process.cwd(), "src/assets/og/figtree-latin-500-normal.woff")),
    readFile(join(process.cwd(), "src/assets/og/instrument-serif-latin-400-italic.woff")),
    readFile(join(process.cwd(), "public/mlp-logo-ink.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const [before, word, after] = title;
  const long = before.length + word.length + after.length > 60;

  // One element per word so long titles wrap. Punctuation right after the serif word stays attached to it.
  const tail = after.match(/^[^\s]+/)?.[0] ?? "";
  const words = (t: string) => t.trim().split(/\s+/).filter(Boolean);
  const tokens = [
    ...words(before).map((text) => ({ text, serif: false, tail: "" })),
    { text: word, serif: true, tail },
    ...words(after.slice(tail.length)).map((text) => ({ text, serif: false, tail: "" })),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background: "#f7f9f8",
          backgroundImage:
            "radial-gradient(circle at 92% 0%, rgba(25,235,134,0.22), rgba(25,235,134,0) 46%), radial-gradient(circle at 0% 100%, #eaf0ed, rgba(234,240,237,0) 55%)",
          color: "#0b1712",
          fontFamily: "Figtree",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={233} height={34} alt="" />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            maxWidth: 1000,
            fontSize: long ? 62 : 76,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            fontWeight: 500,
          }}
        >
          {tokens.map((t, i) => (
            <span
              key={i}
              style={{
                display: "flex",
                marginRight: i < tokens.length - 1 ? "0.24em" : 0,
                ...(t.serif ? { fontFamily: "Instrument Serif", fontWeight: 400, letterSpacing: "-0.01em" } : {}),
              }}
            >
              {t.text}
              {t.tail && <span style={{ fontFamily: "Figtree", fontWeight: 500 }}>{t.tail}</span>}
            </span>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #dbe3df",
            paddingTop: 26,
            fontSize: 24,
            color: "#4a5a53",
          }}
        >
          <span>{footer ?? "Growth partner for interior and renovation firms"}</span>
          <span style={{ color: "#0b1712", fontWeight: 500 }}>myleadpartner.com</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Figtree", data: regular, weight: 400, style: "normal" },
        { name: "Figtree", data: medium, weight: 500, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}

/** Splits a plain title so its last word gets the serif treatment. */
export function splitTitle(text: string): [string, string, string] {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return ["", text, ""];
  const last = words.pop()!;
  const punct = last.match(/[.,!?:;]+$/)?.[0] ?? "";
  return [words.join(" ") + " ", last.slice(0, last.length - punct.length), punct];
}
