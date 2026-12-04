import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Faq from "@/components/ui/Faq";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/content/site";

export default function FaqSection({
  tone = "sun",
  limit,
  items: custom,
  title = "Questions,",
  accent = "answered.",
}: {
  tone?: "soft" | "page" | "tint" | "sun" | "lilac";
  limit?: number;
  items?: readonly { q: string; a: string }[];
  title?: string;
  accent?: string;
}) {
  const all = custom ?? faqs;
  const items = limit ? all.slice(0, limit) : all;
  return (
    <Section tone={tone} id="faq">
      <Container size="narrow">
        <SectionHeading label="Good to know" title={title} accent={accent} />
        <Reveal className="mt-12">
          <Faq items={items} />
        </Reveal>
        <Reveal className="mt-8 text-center text-muted">
          Still wondering about something?{" "}
          <Link href="/contact" className="font-semibold text-brand-ink underline decoration-2 underline-offset-4 hover:text-heading">
            Write to us
          </Link>
          .
        </Reveal>
      </Container>
    </Section>
  );
}
