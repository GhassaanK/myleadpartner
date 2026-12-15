import Image from "next/image";
import Link from "next/link";
import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { bookHref } from "@/lib/site";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>;
}

/** Fades up once when scrolled into view (see PageMotion). */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
}) {
  return (
    <Tag data-reveal="" className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/**
 * Grid or list whose children fade up one after another as it scrolls into view.
 * Each child gets its own reveal wrapper (stretched to full height so cards stay even).
 */
export function Stagger({
  children,
  className = "",
  step = 60,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  as?: "div" | "ol" | "ul" | "dl";
}) {
  const items = Children.toArray(children);
  const Item = Tag === "ol" || Tag === "ul" ? "li" : "div";

  // A <dl> may only hold <div> groups of <dt>/<dd>, so its children reveal themselves
  // instead of getting an extra wrapper.
  if (Tag === "dl") {
    return (
      <dl className={className}>
        {items.map((child, i) =>
          isValidElement<{ style?: CSSProperties }>(child)
            ? cloneElement(child as ReactElement<Record<string, unknown>>, {
                "data-reveal": "",
                style: { ...(child.props.style ?? {}), "--reveal-delay": `${i * step}ms` } as CSSProperties,
              })
            : child,
        )}
      </dl>
    );
  }

  return (
    <Tag className={className}>
      {items.map((child, i) => (
        <Reveal key={i} as={Item} delay={i * step} className="h-full [&>*]:h-full">
          {child}
        </Reveal>
      ))}
    </Tag>
  );
}

/** Inline style for the CSS-only hero entrance, staggered by delay. */
export function rise(delay = 0): CSSProperties {
  return { "--rise-delay": `${delay}ms` } as CSSProperties;
}

type RGB = [number, number, number];
export const palette: Record<"canvas" | "sunken" | "inverse", RGB> = {
  canvas: [247, 249, 248],
  sunken: [238, 243, 240],
  inverse: [11, 23, 18],
};

const easeCurve = [0, 0.013, 0.049, 0.104, 0.175, 0.259, 0.352, 0.45, 0.55, 0.648, 0.741, 0.825, 0.896, 0.951, 0.987, 1];

/** Eased colour stops from one colour to another across a px range, so blends never show a hard band. */
export function easedStops(from: RGB, to: RGB, start: string, lengthPx: number) {
  return easeCurve
    .map((t, i) => {
      const c = from.map((v, k) => Math.round(v + (to[k] - v) * t)).join(",");
      const pos = ((i / (easeCurve.length - 1)) * lengthPx).toFixed(1);
      return `rgb(${c}) calc(${start} + ${pos}px)`;
    })
    .join(", ");
}

/** Sunken (tinted) band that blends in from and out to the page colour. */
export function sunkenBand({ fadeIn = true, fadeOut = true, fade = 160 } = {}): CSSProperties {
  const { canvas, sunken } = palette;
  const top = fadeIn ? easedStops(canvas, sunken, "0%", fade) : `rgb(${sunken.join(",")}) 0%`;
  const bottom = fadeOut ? easedStops(sunken, canvas, `100% - ${fade}px`, fade) : `rgb(${sunken.join(",")}) 100%`;
  return { background: `linear-gradient(to bottom, ${top}, ${bottom})` };
}

/** The one italic serif word inside a heading. */
export function Serif({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-serif font-normal italic tracking-[-0.01em] ${className}`}>{children}</span>;
}

/** Text where words wrapped in *stars* are set in the italic serif, as typed in the editor. */
export function SerifText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/).map((part, i) =>
        part.startsWith("*") && part.endsWith("*") && part.length > 2 ? (
          <Serif key={i} className={className}>
            {part.slice(1, -1)}
          </Serif>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      data-parallax="0.04"
      className={`text-[36px] leading-[40px] font-medium tracking-[-0.035em] text-balance md:text-[52px] md:leading-[56px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`max-w-[640px] text-lg leading-[29px] text-ink-muted ${className}`}>{children}</p>;
}

type ButtonProps = {
  href?: string;
  variant?: "dark" | "ghost" | "mint" | "light";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  pill?: boolean;
  className?: string;
  children: ReactNode;
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,border-color,color,box-shadow,scale] duration-200 active:scale-[0.97] group";
const buttonVariants = {
  dark: "bg-ink text-canvas hover:bg-inverse-raised hover:shadow-[0_8px_20px_-6px_rgba(11,23,18,0.35)]",
  ghost: "bg-surface text-ink border border-line hover:border-line-strong hover:bg-canvas",
  mint: "bg-mint text-ink hover:bg-[#12d679] hover:shadow-[0_8px_24px_-6px_rgba(25,235,134,0.55)]",
  light: "bg-white text-ink hover:bg-white/90",
};
const buttonSizes = {
  sm: "h-[42px] px-[18px] text-[15px]",
  md: "h-[50px] px-[22px] text-base",
  lg: "h-14 px-7 text-[17px]",
};

/** Defaults to the booking calendar at the bottom of the homepage. Pass href for other links. */
export function Button({
  href,
  variant = "dark",
  size = "md",
  arrow = false,
  pill = false,
  className = "",
  children,
}: ButtonProps) {
  const target = href ?? bookHref;
  const external = target.startsWith("http");
  return (
    <Link
      href={target}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${buttonBase} ${pill ? "rounded-full" : "rounded-[10px]"} ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`}
    >
      {children}
      {arrow && <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function Badge({ tone = "mint", children }: { tone?: "mint" | "neutral" | "solid"; children: ReactNode }) {
  const tones = {
    mint: "bg-mint-soft text-mint-ink",
    neutral: "bg-sunken text-ink-muted",
    solid: "bg-mint text-ink",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[13px] leading-none font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

/** Shows the photo when src is set, otherwise a labelled placeholder block. */
export function Photo({
  src,
  alt,
  className = "",
  dark = false,
  sizes = "100vw",
  priority = false,
  imgClassName = "",
}: {
  src: string | null;
  alt: string;
  className?: string;
  /** Extra classes for the image itself, such as object-left to keep a screenshot's left side in view. */
  imgClassName?: string;
  dark?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div data-parallax-img className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
      </div>
    );
  }
  return (
    <div
      className={`flex items-center justify-center text-sm ${dark ? "bg-inverse-raised text-on-inverse-muted" : "bg-placeholder text-ink-subtle"} ${className}`}
    >
      {alt}
    </div>
  );
}

type IconProps = { className?: string; size?: number };
const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function ArrowRight({ className = "", size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={2} {...stroke} className={className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check({ className = "", size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={2.2} {...stroke} className={className} aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export function Cross({ className = "", size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={2.2} {...stroke} className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

const iconPaths = {
  pin: (
    <>
      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  send: <path d="M3 11l18-8-8 18-2-8-8-2z" />,
  camera: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" />
    </>
  ),
  browser: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 9h20" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  inbox: (
    <>
      <path d="M22 12h-6l-2 3h-4l-2-3H2" />
      <path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z" />
    </>
  ),
};

export type IconName = keyof typeof iconPaths;

/** Bare outline icon, for places that need the glyph without a tile. */
export function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={1.75} {...stroke} className={className} aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

export function IconTile({ name, tone = "mint" }: { name: IconName; tone?: "mint" | "neutral" | "dark" | "mint-dark" }) {
  const tones = {
    mint: "bg-mint-soft text-mint-ink",
    neutral: "bg-sunken text-ink-muted",
    dark: "bg-white/[0.06] text-on-inverse-muted",
    "mint-dark": "bg-mint/15 text-mint-light",
  };
  return (
    <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
      <svg width={20} height={20} viewBox="0 0 24 24" strokeWidth={1.75} {...stroke} aria-hidden="true">
        {iconPaths[name]}
      </svg>
    </span>
  );
}
