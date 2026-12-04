import Hero from "@/components/home/Hero";
import PartnerMarquee from "@/components/home/PartnerMarquee";
import StoryIntro from "@/components/home/StoryIntro";
import Values from "@/components/home/Values";
import FocusAreas from "@/components/home/FocusAreas";
import Spotlight from "@/components/home/Spotlight";
import HowItWorks from "@/components/home/HowItWorks";
import Impact from "@/components/home/Impact";
import MentorsPreview from "@/components/home/MentorsPreview";
import TwoPaths from "@/components/home/TwoPaths";
import FaqSection from "@/components/home/FaqSection";

export default function Home() {
  return (
    <>
      <Hero />
      <PartnerMarquee />
      <StoryIntro />
      <Values />
      <FocusAreas />
      <Spotlight />
      <HowItWorks />
      <Impact />
      <MentorsPreview />
      <TwoPaths />
      <FaqSection limit={5} />
    </>
  );
}
