import Image from "next/image";
import { Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import CopyEmail from "@/components/ui/CopyEmail";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { mentorAsk, site } from "@/content/site";
import { photos } from "@/lib/images";

export default function BecomeMentor() {
  return (
    <Section tone="berry" id="become-a-mentor">
      <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-magenta/25 blur-3xl" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          tone="dark"
          label="Become a mentor"
          title="Someone opened a door for you."
          accent="Open one for her."
          intro="We are always looking for women who want to support the next cohort. You don't need to have everything figured out. You only need to be willing to share what you have learned."
        />
        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="relative min-h-[20rem] overflow-hidden rounded-[2rem] bg-deep-plum">
            <Image src={photos.heroMentorship} alt="A mentor listening to a young woman" fill placeholder="blur" sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-[center_40%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-plum/80 to-transparent" aria-hidden="true" />
            <p className="font-display absolute bottom-7 left-7 right-7 text-2xl leading-snug text-white">
              &ldquo;Your story could be the one that changes her direction.&rdquo;
            </p>
          </Reveal>
          <div className="flex flex-col">
            <Stagger className="space-y-4" gap={0.1}>
              {mentorAsk.map((a) => (
                <StaggerItem key={a.title}>
                  <div className="flex gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 transition-colors duration-500 hover:bg-white/[0.11]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-plum-ink">
                      <Check className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-white">{a.title}</h3>
                      <p className="mt-1.5 text-on-band-muted">{a.copy}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap" delay={0.2}>
              <Button href={`mailto:${site.email}?subject=${encodeURIComponent("I'd like to mentor")}`} variant="gold">
                Offer to mentor
              </Button>
              <CopyEmail tone="dark" />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
