import Link from "next/link";
import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { upcomingShows, pastShows } from "@/content/shows";
import type { Show } from "@/content/types";

export const metadata: Metadata = { title: "Shows" };

function ShowRow({ show }: { show: Show }) {
  const d = new Date(show.date);
  const month = d.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const day = d.toLocaleDateString("en-US", { day: "2-digit" });

  return (
    <Card className="bg-card">
      <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="font-serif leading-none shrink-0 sm:w-24">
          <div className="text-xl">{month}</div>
          <div className="text-4xl">{day}</div>
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-2xl">{show.venue}</h3>
          <p className="text-muted-foreground">
            {show.city}
            {show.time && ` · ${show.time}`}
          </p>
          {show.note && <p className="text-muted-foreground text-sm">{show.note}</p>}
        </div>
        {show.soldOut ? (
          <Badge variant="secondary">Sold out</Badge>
        ) : show.ticketUrl ? (
          <Button asChild>
            <a href={show.ticketUrl} target="_blank" rel="noopener noreferrer">
              Tickets
            </a>
          </Button>
        ) : (
          <span className="text-muted-foreground text-sm">At the door</span>
        )}
      </CardContent>
    </Card>
  );
}

export default function ShowsPage() {
  const upcoming = upcomingShows();
  const past = pastShows();

  return (
    <Section surface="maroon" className="pt-32 min-h-[70svh]">
      <Container>
        <SectionHeading as="h1" star="pink">Shows</SectionHeading>

        {upcoming.length > 0 ? (
          <div className="flex flex-col gap-4">
            {upcoming.map((s) => (
              <ShowRow key={`${s.date}-${s.venue}`} show={s} />
            ))}
          </div>
        ) : (
          <div className="max-w-[60ch]">
            <p className="text-lead">
              No dates announced just yet. New shows are posted here first.
            </p>
            <Button asChild variant="link" className="mt-2 px-0 text-lead">
              <Link href="/contact">Get in touch about booking →</Link>
            </Button>
          </div>
        )}

        {past.length > 0 && (
          <Accordion type="single" collapsible className="mt-16">
            <AccordionItem value="past">
              <AccordionTrigger className="font-serif text-2xl">
                Past shows
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 pt-4">
                {past.map((s) => (
                  <ShowRow key={`${s.date}-${s.venue}`} show={s} />
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </Container>
    </Section>
  );
}
