"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import MentorCard from "./MentorCard";
import { mentors } from "@/content/site";

export default function MentorGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const items = mentors.map((m) => ({
    src: m.image,
    alt: `${m.name}, ${m.title}`,
  }));
  return (
    <Section tone="page" dots>
      <Container>
        <SectionHeading
          label="Our mentors"
          title="The women in"
          accent="your corner."
          intro="These are some of the women who give their time to our cohorts. Tap any card to see it up close."
        />
        <Stagger className="mt-16 flex flex-wrap justify-center gap-4 sm:gap-5" gap={0.06}>
          {mentors.map((m, i) => (
            <StaggerItem key={m.image} className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.834rem)] lg:w-[calc(25%-0.9375rem)] xl:w-[calc(20%-1rem)]">
              <MentorCard {...m} onClick={() => setOpen(i)} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </Section>
  );
}
