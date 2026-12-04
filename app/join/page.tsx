import type { Metadata } from "next";
import { Clock, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import CopyEmail from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import ApplyForm from "@/components/join/ApplyForm";
import { heroes } from "@/lib/images";
import { heroImages, site, steps } from "@/content/site";

export const metadata: Metadata = {
  title: "Apply to join",
  description: "Apply to join Baobabs Women Network for mentorship, community and career growth as a young African woman.",
  alternates: { canonical: "/join" },
};

export default function JoinPage() {
  return (
    <>
      <PageHero
        image={heroes.join}
        imageAlt={heroImages.join.alt}
        crumb="Apply"
        label="Apply now"
        title="Tell us about"
        accent="you."
        intro="A few minutes today could open doors for years to come. Fill in the form below and someone from our team will be in touch."
        position={heroImages.join.position}
      />
      <Section tone="lilac" dots>
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
            <ApplyForm />
            <aside className="space-y-5 lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-[2rem] bg-plum p-8 text-white shadow-lift dark:bg-grape">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">What happens next</p>
                  <ol className="mt-6 space-y-5">
                    {steps.slice(1).map((s, i) => (
                      <li key={s.title} className="flex gap-4">
                        <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-gold ring-4 ring-gold/25" aria-hidden="true" />
                        <div>
                          <p className="font-display text-lg text-white">{s.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-mist/80">{s.copy}</p>
                        </div>
                        <span className="sr-only">Step {i + 2}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="rounded-[2rem] border border-line bg-card p-8 shadow-soft">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-tint text-brand-ink">
                      <Clock className="h-5 w-5" />
                    </span>
                    <p className="font-display text-xl text-heading">Up to two weeks</p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Every application is read by hand, so please be patient with us. It&apos;s worth the wait.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="rounded-[2rem] border border-line bg-tint p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card text-brand-ink">
                      <Mail className="h-5 w-5" />
                    </span>
                    <p className="font-display text-xl text-heading">Questions first?</p>
                  </div>
                  <a href={`mailto:${site.email}`} className="mt-3 block break-words font-semibold text-brand-ink hover:text-heading">
                    {site.email}
                  </a>
                  <CopyEmail className="mt-4" />
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
