import Link from "next/link";
import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { quotes, photos, hasPressKit } from "@/content/press";
import { bio } from "@/content/bio";

export const metadata: Metadata = { title: "Press" };

export default function PressPage() {
  return (
    <Section surface="cream" className="pt-32 min-h-[70svh]">
      <Container>
        <SectionHeading as="h1">Press</SectionHeading>

        <div className="max-w-[60ch] space-y-4">
          <h2 className="font-serif text-3xl">Short bio</h2>
          <p className="text-body">{bio.short}</p>
          <h2 className="font-serif text-3xl pt-6">Full bio</h2>
          {bio.long.map((p) => (
            <p key={p.slice(0, 32)} className="text-body">
              {p}
            </p>
          ))}
        </div>

        {quotes.length > 0 && (
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {quotes.map((q) => (
              <Card key={q.quote.slice(0, 32)} className="bg-card">
                <CardContent>
                  <blockquote className="font-serif text-2xl">
                    &ldquo;{q.quote}&rdquo;
                  </blockquote>
                  <p className="text-muted-foreground mt-3">— {q.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!hasPressKit() && (
          <p className="text-muted-foreground mt-16 text-lead max-w-[60ch]">
            Hi-res photos, press quotes and a tech rider are on their way. For
            anything you need in the meantime,{" "}
            <Link href="/contact" className="underline">
              get in touch
            </Link>
            .
          </p>
        )}

        {photos.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-3xl mb-6">Photos</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p) => (
                <figure key={p.src}>
                  {/* Originals, deliberately not optimised — bookers need them untouched. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} className="w-full" />
                  <figcaption className="text-muted-foreground mt-2 text-sm">
                    {p.dimensions}
                    {p.credit && ` · ${p.credit}`}
                  </figcaption>
                  <Button asChild variant="link" className="px-0">
                    <a href={p.downloadUrl} download>
                      Download
                    </a>
                  </Button>
                </figure>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
