import Link from "next/link";
import { ArrowUpRight, Building2, CalendarHeart, Megaphone, Mic, Share2, UserRoundPlus, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionDecor from "@/components/ui/SectionDecor";
import FeatureCard, { type CardLook } from "@/components/ui/FeatureCard";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { site, waysToHelp } from "@/content/site";

const icons: { icon: LucideIcon; accent: number[] }[] = [
  { icon: UserRoundPlus, accent: [2, 3] },
  { icon: Building2, accent: [3, 4, 5, 6] },
  { icon: CalendarHeart, accent: [1] },
  { icon: Mic, accent: [0] },
  { icon: Share2, accent: [1] },
  { icon: Megaphone, accent: [2] },
];
const looks: CardLook[] = ["plum", "white", "pink", "white", "pink", "magenta"];

export default function WaysToHelp() {
  return (
    <Section tone="soft" glow="none" id="ways">
      <SectionDecor />
      <Container>
        <SectionHeading
          label="Ways to get involved"
          title="There's a role for"
          accent="everyone."
          intro="An hour of your time, a room for an event, a budget for a cohort or simply sharing a post. Every bit of it helps a young woman move forward."
        />
        <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.07}>
          {waysToHelp.map((w, i) => {
            const href = "href" in w && w.href ? w.href : `mailto:${site.email}?subject=${encodeURIComponent(w.subject)}`;
            const dark = looks[i] === "plum" || looks[i] === "magenta";
            const linkCls = `mt-6 inline-flex items-center gap-2 self-start font-bold transition-colors duration-300 ${
              dark ? "text-gold hover:text-white" : "text-brand-ink hover:text-heading"
            }`;
            const label = (
              <>
                {w.cta}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </>
            );
            return (
              <StaggerItem key={w.title}>
                <FeatureCard {...icons[i]} title={w.title} copy={w.copy} look={looks[i]}>
                  {href.startsWith("/") ? (
                    <Link href={href} className={linkCls}>
                      {label}
                    </Link>
                  ) : (
                    <a href={href} className={linkCls}>
                      {label}
                    </a>
                  )}
                </FeatureCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}
