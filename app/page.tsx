import Image from "next/image";
import { Hero } from "@/components/sections/hero";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { MediaGrid } from "@/components/media/media-grid";
import { ContactBlock } from "@/components/sections/contact-block";
import { bio } from "@/content/bio";
import { media } from "@/content/media";

/**
 * The home page is a lobby: each block is a teaser that ends in a link to
 * its own page, rather than the whole site in one scroll.
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      <Section surface="cream">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-[1.6fr_1fr]">
            <div>
              <SectionHeading>About</SectionHeading>
              <div className="space-y-4">
                {bio.long.map((para) => (
                  <p key={para.slice(0, 32)} className="text-body max-w-[60ch]">
                    {para}
                  </p>
                ))}
                {bio.note && <p className="text-body font-bold">{bio.note}</p>}
              </div>
            </div>
            <Image
              src="/images/about-photo.jpg"
              alt="Ha Do"
              width={424}
              height={565}
              sizes="(max-width: 768px) 100vw, 424px"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </Container>
      </Section>

      <Section surface="charcoal">
        <Container>
          <SectionHeading star="pink">Media</SectionHeading>
          <MediaGrid items={media} />
        </Container>
      </Section>

      <Section surface="teal">
        <Container>
          <SectionHeading>Contact</SectionHeading>
          <ContactBlock />
        </Container>
      </Section>
    </>
  );
}
