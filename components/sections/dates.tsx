import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/layout/reveal";
import { cn } from "@/lib/utils";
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
 * The small tracked caption over each group of rows. With no rows under
 * it, its bottom margin would double up with the gap between groups and
 * the spacing would read as uneven, so it drops.
 */
function GroupLabel({
  children,
  alone = false,
}: {
  children: React.ReactNode;
  alone?: boolean;
}) {
  return (
    <Reveal
      className={cn(
        "font-sans text-xs font-bold tracking-[0.12em] uppercase opacity-70",
        !alone && "mb-2",
      )}
    >
      {children}
    </Reveal>
  );
}

/**
 * Sits directly under the hero. Renders nothing until there is at least
 * one date in content/shows.ts, so the page never shows an empty band.
 *
 * The two groups are spaced the same way — one `space-y-10` rhythm from
 * the heading down — so "No upcoming dates" sits exactly as far below
 * the heading as "Previously" sits below the group before it.
 */
export function Dates() {
  const upcoming = upcomingShows();
  const past = pastShows();
  if (upcoming.length === 0 && past.length === 0) return null;

  return (
    <Section surface="maroon" id="shows">
      <Container>
        <SectionHeading>Dates</SectionHeading>

        <div className="space-y-10">
          <div>
            {upcoming.length === 0 ? (
              <GroupLabel alone>No upcoming dates</GroupLabel>
            ) : (
              <>
                <GroupLabel>Upcoming</GroupLabel>
                {upcoming.map((show, i) => (
                  <DateRow
                    key={`${show.date}-${show.venue}`}
                    show={show}
                    delay={i * 70}
                  />
                ))}
              </>
            )}
          </div>

          {past.length > 0 && (
            <div>
              <GroupLabel>Previously</GroupLabel>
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
        </div>
      </Container>
    </Section>
  );
}
