import Image from "next/image";
import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/layout/reveal";
import { bio } from "@/content/bio";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Section surface="cream" inner>
      <Container>
        <SectionHeading as="h1">About</SectionHeading>
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            {bio.long.map((para, i) => (
              <Reveal key={para.slice(0, 32)} delay={i * 70}>
                <p className="text-body max-w-[60ch]">{para}</p>
              </Reveal>
            ))}
            {bio.note && (
              <Reveal delay={bio.long.length * 70}>
                <p className="text-body font-bold">{bio.note}</p>
              </Reveal>
            )}
          </div>
          <Reveal delay={120}>
            <Image
              src="/images/about-photo.jpg"
              alt="Ha Do"
              width={424}
              height={565}
              sizes="(max-width: 768px) 100vw, 424px"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
