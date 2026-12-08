import Link from "next/link";
import { Container } from "./container";
import { site, socials, visibleNav } from "@/content/site";

/**
 * A short band, not a full-height section — the one part of the page that
 * stays the height of its contents. Heading and subline on the left, the
 * email and socials right-aligned opposite it.
 */
export function SiteFooter() {
  return (
    <footer className="surface-teal bg-background text-foreground">
      <Container className="flex flex-col items-start justify-between gap-10 py-12 md:flex-row md:items-center">
        <div className="shrink-0">
          <h2 className="font-serif text-subhead leading-none">Contact</h2>
          <p className="mt-2 font-sans text-body opacity-80">
            Bookings, press and collaborations.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <a
            href={`mailto:${site.email}`}
            className="font-serif text-lead leading-tight border-b-2 border-current pb-1 md:text-[clamp(1.5rem,2.4cqw,2.125rem)]"
          >
            {site.email}
          </a>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-body">
            {socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-current/40 pb-px lowercase"
              >
                {s.label}
              </a>
            ))}
            {visibleNav().map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-current/40 pb-px lowercase"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className="font-sans text-body font-bold">
            @{site.copyrightYear} {site.name}
          </p>
          {site.footerNote && (
            <p className="font-sans text-body text-accent italic">
              {site.footerNote}
            </p>
          )}
        </div>
      </Container>
    </footer>
  );
}
