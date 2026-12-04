import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import MentorGrid from "@/components/mentors/MentorGrid";
import MentorTypes from "@/components/mentors/MentorTypes";
import BecomeMentor from "@/components/mentors/BecomeMentor";
import { heroes } from "@/lib/images";
import { heroImages } from "@/content/site";

export const metadata: Metadata = {
  title: "Our mentors",
  description:
    "Meet the engineers, founders, investors, analysts and storytellers who mentor young women at Baobabs Women Network, and find out how to become a mentor.",
  alternates: { canonical: "/mentors" },
};

export default function MentorsPage() {
  return (
    <>
      <PageHero
        image={heroes.mentors}
        imageAlt={heroImages.mentors.alt}
        crumb="Mentors"
        label="Our mentors"
        title="Women who've"
        accent="been there."
        intro="Every cohort learns from women who have built real careers in tech, finance, media and business."
        position={heroImages.mentors.position}
      />
      <MentorGrid />
      <MentorTypes />
      <BecomeMentor />
    </>
  );
}
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import MentorGrid from "@/components/mentors/MentorGrid";
import BecomeMentor from "@/components/mentors/BecomeMentor";
import { heroes } from "@/lib/images";
import { heroImages } from "@/content/site";

export const metadata: Metadata = {
  title: "Our mentors",
  description:
    "Meet the engineers, founders, investors, analysts and storytellers who mentor young women at Baobabs Women Network, and find out how to become a mentor.",
  alternates: { canonical: "/mentors" },
};

export default function MentorsPage() {
  return (
    <>
      <PageHero
        image={heroes.mentors}
        imageAlt={heroImages.mentors.alt}
        crumb="Mentors"
        label="Our mentors"
        title="Women who've"
        accent="been there."
        intro="Every cohort learns from women who have built real careers in tech, finance, media and business."
        position={heroImages.mentors.position}
      />
      <MentorGrid />
      <BecomeMentor />
    </>
  );
}
