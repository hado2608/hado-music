"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Container } from "./container";
import { cn } from "@/lib/utils";
import { site, socials, visibleNav } from "@/content/site";

const SURFACES = {
  maroon: "surface-maroon",
  cream: "surface-cream",
  charcoal: "surface-charcoal",
  teal: "surface-teal",
} as const;

type Surface = keyof typeof SURFACES;

const HEADER_H = 64; // h-16

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [surface, setSurface] = useState<Surface>("maroon");
  const items = visibleNav();

  // Transparent over the hero, solid once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /*
   * Take the colours of whatever band is behind the header.
   *
   * Everything here is drawn from surface tokens — text-foreground,
   * bg-background, border-border — so swapping the one surface class is
   * the whole fix for cream-on-cream text over the light sections.
   *
   * The observer watches a one-pixel sliver at the header's own height:
   * `-64px` off the top, `-100%` off the bottom. Exactly one band can
   * cross that line, and it is the band the header is sitting on.
   */
  useEffect(() => {
    const bands = document.querySelectorAll<HTMLElement>("[data-surface]");
    if (bands.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const next = entry.target.getAttribute("data-surface");
          if (next && next in SURFACES) setSurface(next as Surface);
        }
      },
      { rootMargin: `-${HEADER_H}px 0px -100% 0px`, threshold: 0 },
    );
    bands.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        SURFACES[surface],
        // `text-foreground` on the header itself, not just on the links:
        // the surface class only redefines the tokens. Without this the
        // menu button inherits <body>'s colour and goes cream-on-cream
        // over the light bands.
        "fixed inset-x-0 top-0 z-50 text-foreground transition-colors duration-300",
        scrolled
          ? "bg-background/95 border-border border-b backdrop-blur"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={(e) => {
            /*
             * Already on the home page? Next treats this as a no-op route
             * change and leaves the scroll where it is — and now that the
             * nav is anchor-based, "where it is" is usually partway down.
             * So scroll up ourselves and drop the #hash, which otherwise
             * stays in the URL and would send you back down on reload.
             *
             * No `behavior` on purpose: that inherits the stylesheet's
             * scroll-behavior, so this matches the anchor links and stays
             * gated by any reduced-motion rule rather than hard-coding a
             * smooth scroll here.
             */
            if (pathname === "/") {
              e.preventDefault();
              window.history.replaceState(null, "", "/");
              window.scrollTo({ top: 0 });
            }
          }}
          className="font-serif text-2xl tracking-[-0.04em] text-foreground transition-opacity hover:opacity-80"
        >
          {site.name}
        </Link>

        {/* Desktop */}
        <nav className="hidden items-center gap-6 md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "nav-link font-sans text-base lowercase",
                pathname === item.href
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className={cn(SURFACES[surface], "bg-background")}>
            <SheetHeader>
              <SheetTitle className="font-serif text-3xl text-foreground">
                {site.name}
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              {items.map((item) => (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="font-serif text-4xl lowercase text-foreground py-2"
                  >
                    {item.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-2 p-4">
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground font-sans lowercase"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
