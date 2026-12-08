import Image from "next/image";
import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { bio } from "@/content/bio";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Section surface="cream" className="pt-32">
      <Container>
        <SectionHeading as="h1">About</SectionHeading>
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            {bio.long.map((para) => (
              <p key={para.slice(0, 32)} className="text-body max-w-[60ch]">
                {para}
              </p>
            ))}
            {bio.note && <p className="text-body font-bold">{bio.note}</p>}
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
  );
}
