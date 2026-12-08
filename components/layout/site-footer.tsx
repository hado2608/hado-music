import Link from "next/link";
import Image from "next/image";
import { Container } from "./container";
import { Separator } from "@/components/ui/separator";
import { site, socials, visibleNav } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="surface-teal bg-background text-foreground">
      <Container className="flex flex-col items-center py-12">
        <nav className="mb-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {visibleNav().map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link font-sans lowercase"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mb-8 flex gap-6">
          {socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link font-sans lowercase"
            >
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="nav-link font-sans">
            email
          </a>
        </div>

        <Image
          src="/images/deco-line-h.svg"
          alt=""
          aria-hidden
          width={460}
          height={29}
          className="mb-6 h-auto w-full max-w-[460px]"
        />

        <Separator className="sr-only" />

        <div className="text-center font-sans text-base">
          <p className="font-bold">@{site.copyrightYear} {site.name}</p>
          {site.footerNote && (
            <p className="text-accent italic">{site.footerNote}</p>
          )}
        </div>
      </Container>
    </footer>
  );
}
