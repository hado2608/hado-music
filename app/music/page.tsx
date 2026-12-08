import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { MediaGrid } from "@/components/media/media-grid";
import { media } from "@/content/media";
import { album, hasAlbum } from "@/content/album";
import { hasLinks } from "@/content/links";

export const metadata: Metadata = { title: "Music" };

export default function MusicPage() {
  return (
    <>
      {hasAlbum() && (
        <Section surface="cream" className="pt-32">
          <Container>
            <SectionHeading as="h1">{album.title}</SectionHeading>
            {album.blurb && <p className="text-body max-w-[60ch]">{album.blurb}</p>}
            {album.tracklist.length > 0 && (
              <ol className="mt-8 max-w-[520px] space-y-2">
                {album.tracklist.map((t) => (
                  <li key={t.n} className="flex gap-4 border-b border-border py-2">
                    <span className="text-muted-foreground tabular-nums">
                      {String(t.n).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-xl flex-1">{t.title}</span>
                    {t.duration && (
                      <span className="text-muted-foreground tabular-nums">
                        {t.duration}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </Container>
        </Section>
      )}

      <Section surface="charcoal" className={hasAlbum() ? undefined : "pt-32"}>
        <Container>
          <SectionHeading
            as={hasAlbum() ? "h2" : "h1"}
            star="pink"
            subtitle="See Ha in her element!"
          >
            Media
          </SectionHeading>
          <MediaGrid items={media} />
          {!hasAlbum() && !hasLinks() && (
            <p className="text-muted-foreground mt-12 text-lead">
              Album details and streaming links are on their way.
            </p>
          )}
        </Container>
      </Section>
    </>
  );
}
