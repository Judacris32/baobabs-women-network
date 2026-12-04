import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactBlock from "@/components/contact/ContactBlock";
import FaqSection from "@/components/home/FaqSection";
import { heroes } from "@/lib/images";
import { heroImages } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Baobabs Women Network about joining, mentoring, partnerships or media.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={heroes.contact}
        imageAlt={heroImages.contact.alt}
        crumb="Contact"
        label="Say hello"
        title="Let's"
        accent="talk."
        intro="Questions about joining, mentoring or partnering? We read every message and reply as soon as we can."
        position={heroImages.contact.position}
      />
      <ContactBlock />
      <FaqSection tone="sun" />
    </>
  );
}
