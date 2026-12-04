import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { photos } from "@/lib/images";

const PATHS = [
  {
    img: photos.statMentoredBg,
    alt: "A young woman writing notes at her desk",
    tag: "For young women",
    title: "Join the network",
    copy: "You don't need to have it all figured out. Come as you are, tell us where you want to go, and we'll help you find the people and the room to get there.",
    points: ["Mentorship from women in your field", "Career development and practical skills", "A community that keeps showing up"],
    cta: "Apply as a mentee",
    href: "/join",
  },
  {
    img: photos.heroMentorship,
    alt: "A mentor and mentee in conversation",
    tag: "For professionals & organisations",
    title: "Partner with us",
    copy: "Whether you've got an hour to mentor, a platform to lend or a budget to back a cohort, there's a role for you in building what comes next.",
    points: ["Mentor a cohort", "Sponsor a programme", "Host or co-brand an event"],
    cta: "Become a partner",
    href: "/get-involved",
  },
];

export default function TwoPaths() {
  return (
    <Section tone="lilac" glow="left">
      <Container>
        <SectionHeading label="Get involved" title="Two paths." accent="One mission." intro="Whether you're here to grow or here to give, there's a place for you at the table." />
        <Stagger className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2" gap={0.14}>
          {PATHS.map((p, i) => (
            <StaggerItem key={p.title}>
              <Link
                href={p.href}
                className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-plum">
                  <Image
                    src={p.img}
                    alt={p.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-[center_30%] transition-transform duration-1000 group-hover:scale-[1.05]"
                  />
                  <span className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] ${i === 0 ? "bg-gold text-plum-ink" : "bg-white text-plum"}`}>
                    {p.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-8 sm:p-10">
                  <h3 className="font-display text-3xl text-heading">{p.title}</h3>
                  <span className="mt-3 block h-1 w-10 rounded-full bg-gold" aria-hidden="true" />
                  <p className="mt-5 leading-relaxed text-muted">{p.copy}</p>
                  <ul className="mt-6 space-y-3">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-[0.97rem] font-medium text-body">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tint text-brand-ink">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-3 pt-9 font-semibold text-brand-ink">
                    {p.cta}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-on-brand transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
