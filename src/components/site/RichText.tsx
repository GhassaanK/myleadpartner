import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "next-sanity";
import { imageUrl } from "@/sanity/image";
import { prose } from "@/lib/prose";

type ImageValue = { asset?: { _ref?: string }; alt?: string; caption?: string };

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: ImageValue }) => {
      const src = imageUrl(value, 1600);
      if (!src) return null;
      return (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={value.alt || ""} loading="lazy" className="w-full rounded-2xl" />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href || "#";
      const external = /^https?:\/\//.test(href) && !href.includes("myleadpartner.com");
      return (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
};

/** Rich text written in the editor (Sanity), with the site's article typography. */
export function RichText({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className={prose}>
      <PortableText value={value} components={components} />
    </div>
  );
}
