import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { ContactBlock } from "@/components/sections/contact-block";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Section surface="teal" className="pt-32 min-h-[70svh]">
      <Container>
        <SectionHeading as="h1">Contact</SectionHeading>
        <ContactBlock />
      </Container>
    </Section>
  );
}
