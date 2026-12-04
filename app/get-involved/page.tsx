import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import WaysToHelp from "@/components/involve/WaysToHelp";
import Tiers from "@/components/involve/Tiers";
import PartnerGrid from "@/components/involve/PartnerGrid";
import FaqSection from "@/components/home/FaqSection";
import { heroes } from "@/lib/images";
import { heroImages, partnerFaqs, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Mentor a cohort, sponsor a programme, host an event, volunteer your skills or lend your platform. Partner with Baobabs Women Network to help young African women grow.",
  alternates: { canonical: "/get-involved" },
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        image={heroes.getInvolved}
        imageAlt={heroImages.getInvolved.alt}
        crumb="Get involved"
        label="Partner with us"
        title="Help us grow"
        accent="the next generation."
        intro="Mentors, sponsors, volunteers and media partners make every cohort possible. Here is how you can be part of it."
        position={heroImages.getInvolved.position}
      >
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button href={`mailto:${site.email}?subject=${encodeURIComponent("Partnering with Baobabs Women Network")}`} variant="gold">
            Start a conversation
          </Button>
          <Button href="#partnerships" variant="glass">
            See partnership options
          </Button>
        </div>
      </PageHero>
      <WaysToHelp />
      <Tiers />
      <PartnerGrid />
      <FaqSection tone="soft" items={partnerFaqs} title="Partner questions," accent="answered." />
    </>
  );
}
