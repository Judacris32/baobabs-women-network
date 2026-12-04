import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { partnerGroups } from "@/content/site";
import { partnerImages } from "@/lib/images";

export default function PartnerGrid() {
  return (
    <Section tone="sun" id="partners">
      <Container>
        <SectionHeading
          label="Partners & collaborators"
          title="Backed by names"
          accent="you'd trust."
          intro="From boardrooms to broadcast booths, these organisations back what we're building with funding, platforms and real belief in the mission."
        />
        {partnerGroups.map((g) => (
          <div key={g.title} className="mt-16">
            <Reveal className="text-center">
              <h3 className="font-display text-2xl text-heading sm:text-3xl">{g.title}</h3>
              <p className="mx-auto mt-2 max-w-xl text-muted">{g.copy}</p>
            </Reveal>
            <Stagger className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4" gap={0.07}>
              {g.logos.map((l) => (
                <StaggerItem key={l.image}>
                  <div className="group flex h-full flex-col items-center gap-4 rounded-[1.5rem] border border-line bg-card p-6 text-center shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                    <div className="flex h-24 w-full items-center justify-center rounded-2xl bg-white p-3">
                      <Image
                        src={partnerImages[l.image as keyof typeof partnerImages]}
                        alt={`${l.label} partner logo`}
                        sizes="180px"
                        className="max-h-[4.5rem] w-auto max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-sm font-semibold text-heading">{l.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        ))}
      </Container>
    </Section>
  );
}
