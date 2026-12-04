import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import StoryLong from "@/components/about/StoryLong";
import MissionVision from "@/components/about/MissionVision";
import Values from "@/components/home/Values";
import Approach from "@/components/about/Approach";
import Journey from "@/components/about/Journey";
import Impact from "@/components/home/Impact";
import { heroes } from "@/lib/images";
import { heroImages } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Founded in March 2021, Baobabs Women Network empowers young African women through mentorship, knowledge sharing, professional development and meaningful connections.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={heroes.about}
        imageAlt={heroImages.about.alt}
        crumb="About"
        label="Who we are"
        title="Built by women,"
        accent="for women."
        intro="We are a mentorship community helping young African women grow into confident, skilled leaders in their careers, their businesses and their communities."
        position={heroImages.about.position}
      />
      <StoryLong />
      <MissionVision />
      <Values />
      <Approach />
      <Journey />
      <Impact />
    </>
  );
}
