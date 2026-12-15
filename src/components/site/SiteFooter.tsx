import Link from "next/link";
import { services } from "@/content/services";
import { contactEmail } from "@/lib/site";
import { Container } from "./ui";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Results", href: "/results" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
  {
    title: "Services",
    links: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  {
    title: "Contact",
    links: [
      { label: "Book a call", href: "/#book" },
      { label: contactEmail, href: `mailto:${contactEmail}` },
    ],
  },
];

const linkStyle =
  "relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-on-inverse hover:after:scale-x-100";

export function SiteFooter() {
  return (
    <footer data-hide-floating-cta="" className="bg-inverse pt-14 pb-10 text-sm text-on-inverse-muted">
      <Container className="flex flex-col gap-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-3">
            <span className="text-base font-semibold text-on-inverse">My Lead Partner</span>
            <p className="max-w-[300px] leading-[22px]">
              Ads, Google and appointment setting for interior design and renovation firms.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-3">
              <span className="font-semibold text-on-inverse">{col.title}</span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    {link.href.startsWith("mailto:") ? (
                      <a href={link.href} className={linkStyle}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={linkStyle}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6">&copy; {new Date().getFullYear()} My Lead Partner</div>
      </Container>
    </footer>
  );
}
