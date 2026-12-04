import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import CopyEmail from "@/components/ui/CopyEmail";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { contactTopics, site } from "@/content/site";

export default function ContactBlock() {
  return (
    <Section tone="lilac" dots>
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-plum p-9 text-white shadow-lift sm:p-12 dark:bg-grape">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-magenta/40 blur-3xl" aria-hidden="true" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gold text-plum-ink">
                <Mail className="h-6 w-6" />
              </span>
              <p className="relative mt-8 text-sm font-bold uppercase tracking-[0.2em] text-gold">Email is the fastest way to reach us</p>
              <a
                href={`mailto:${site.email}`}
                className="font-display relative mt-4 block break-words text-3xl leading-tight text-white transition-colors hover:text-blush sm:text-[2.6rem]"
              >
                {site.email}
              </a>
              <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button href={`mailto:${site.email}`} variant="gold">
                  Send an email
                </Button>
                <CopyEmail tone="dark" />
              </div>
              <div className="relative mt-10 border-t border-white/15 pt-8">
                <div className="text-mist/85">
                  <p>
                    Based in {site.city}, {site.country}
                  </p>
                  <p className="mt-1 text-sm text-mist/70">Working with women across Nigeria and beyond</p>
                </div>
              </div>
              <div className="relative mt-auto grid grid-cols-1 gap-3 pt-8 sm:grid-cols-2">
                {[
                  { href: "/join", title: "Apply to join", copy: "Ready to grow? Start your application." },
                  { href: "/get-involved", title: "Partner with us", copy: "Mentor, sponsor or volunteer." },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-4 transition-all duration-500 hover:border-gold hover:bg-gold hover:text-plum-ink"
                  >
                    <span>
                      <span className="block font-semibold">{l.title}</span>
                      <span className="mt-0.5 block text-xs opacity-80">{l.copy}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="font-display text-3xl text-heading sm:text-4xl">
                What can we <span className="accent-marker">help with?</span>
              </h2>
              <p className="mt-3 text-muted">Pick a topic and we&apos;ll open an email with the subject filled in.</p>
            </Reveal>
            <Stagger className="mt-7 space-y-3" gap={0.07}>
              {contactTopics.map((t) => (
                <StaggerItem key={t.title}>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(t.title)}`}
                    className="group flex items-center justify-between gap-4 rounded-[1.25rem] border border-line bg-card p-5 shadow-soft transition-all duration-500 hover:-translate-y-0.5 hover:border-brand hover:shadow-lift"
                  >
                    <span>
                      <span className="font-display block text-xl text-heading">{t.title}</span>
                      <span className="mt-1 block text-sm text-muted">{t.copy}</span>
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint text-brand-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-on-brand">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Container>
    </Section>
  );
}
