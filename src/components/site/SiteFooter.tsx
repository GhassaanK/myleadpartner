import Link from "next/link";
import { Container } from "./ui";

const links = [
  { label: "Services", href: "/services" },
  { label: "Results", href: "/results" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Privacy", href: "/privacy" },
];

export function SiteFooter() {
  return (
    <footer data-hide-floating-cta="" className="bg-inverse py-14 text-sm text-on-inverse-muted">
      <Container className="flex flex-wrap items-center justify-between gap-6">
        <span className="text-base font-semibold text-on-inverse">My Lead Partner</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-on-inverse hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <span>&copy; {new Date().getFullYear()} My Lead Partner</span>
      </Container>
    </footer>
  );
}
