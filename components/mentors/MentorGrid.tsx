"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Lightbox from "@/components/ui/Lightbox";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import MentorCard from "./MentorCard";
import { mentors } from "@/content/site";
import { mentorImages } from "@/lib/images";

export default function MentorGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const items = mentors.map((m) => ({
    src: mentorImages[m.image as keyof typeof mentorImages],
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
        <Stagger className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5" gap={0.06}>
          {mentors.map((m, i) => (
            <StaggerItem key={m.name}>
              <MentorCard {...m} onClick={() => setOpen(i)} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </Section>
  );
}
