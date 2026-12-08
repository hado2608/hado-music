import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { album, hasAlbum } from "@/content/album";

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

    </>
  );
}
