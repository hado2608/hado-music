import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/layout/reveal";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { upcomingShows, pastShows } from "@/content/shows";
import type { Show } from "@/content/types";

const day = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

/** One row: date in serif on the left, then venue, then city. */
function DateRow({
  show,
  past = false,
  delay = 0,
}: {
  show: Show;
  past?: boolean;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-current/20 py-3 last:border-b"
    >
      <span
        className={`font-serif text-lead w-full shrink-0 sm:w-[11rem] ${past ? "opacity-70" : ""}`}
      >
        {day(show.date)}
      </span>
      <span className="font-sans text-body w-full shrink-0 font-bold sm:w-[16rem]">
        {show.venue}
        {show.soldOut && " — sold out"}
      </span>
      <span className="font-sans text-body grow opacity-70">
        {show.city}
        {show.note && <span className="italic"> — {show.note}</span>}
      </span>
      {show.ticketUrl && !show.soldOut && (
        <a
          href={show.ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans text-body text-primary border-b border-current pb-px font-bold"
        >
          Tickets
        </a>
      )}
    </Reveal>
  );
}

/**
 * Sits directly under the hero. Renders nothing until there is at least
 * one date in content/shows.ts, so the page never shows an empty band.
 */
export function Dates() {
  const upcoming = upcomingShows();
  const past = pastShows();
  if (upcoming.length === 0 && past.length === 0) return null;

  return (
    <Section surface="maroon" id="shows">
      <Container>
        <SectionHeading>Dates</SectionHeading>

        {upcoming.map((show, i) => (
          <DateRow
            key={`${show.date}-${show.venue}`}
            show={show}
            delay={i * 70}
          />
        ))}

        {past.length > 0 && (
          <div className="mt-10">
            <div className="font-sans mb-2 text-xs font-bold tracking-[0.12em] uppercase opacity-70">
              Previously
            </div>
            {past.map((show, i) => (
              <DateRow
                key={`${show.date}-${show.venue}`}
                show={show}
                past
                delay={i * 70}
              />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
