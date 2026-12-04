import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Pillars from "@/components/programmes/Pillars";
import Offerings from "@/components/programmes/Offerings";
import Spotlight from "@/components/home/Spotlight";
import Audiences from "@/components/programmes/Audiences";
import HowItWorks from "@/components/home/HowItWorks";
import Outcomes from "@/components/programmes/Outcomes";
import CohortMentors from "@/components/programmes/CohortMentors";
import FaqSection from "@/components/home/FaqSection";
import { heroes } from "@/lib/images";
import { cohortJourney, heroImages, programmeFaqs } from "@/content/site";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "Mentorship cohorts, Baobab Digital Futures, masterclasses, the Leadership Circle, the Founders' Lab and community meetups. Find the Baobabs Women Network programme that fits you.",
  alternates: { canonical: "/programmes" },
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        image={heroes.programmes}
        imageAlt={heroImages.programmes.alt}
        crumb="Programmes"
        label="Programmes & cohorts"
        title="Everything you need"
        accent="to grow."
        intro="Mentorship, practical skills and a community that keeps showing up for you. This is how we help young women move forward."
        position={heroImages.programmes.position}
      >
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button href="/join">Apply to join</Button>
          <Button href="#programmes" variant="glass">
            Explore programmes
          </Button>
        </div>
      </PageHero>
      <Pillars />
      <Offerings />
      <Spotlight showDetails={false} />
      <Audiences />
      <HowItWorks
        tone="tint"
        iconSet="journey"
        items={cohortJourney}
        label="Inside a cohort"
        title="What your journey"
        accent="looks like."
        intro="Every cohort follows the same simple rhythm, so you always know what comes next and where you are heading."
      />
      <Outcomes />
      <CohortMentors />
      <FaqSection tone="tint" items={programmeFaqs} title="Programme questions," accent="answered." />
    </>
  );
}
