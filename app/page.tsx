import Hero from "@/components/home/Hero";
import MentorsPreview from "@/components/home/MentorsPreview";
import StoryIntro from "@/components/home/StoryIntro";
import FocusAreas from "@/components/home/FocusAreas";
import Spotlight from "@/components/home/Spotlight";
import Impact from "@/components/home/Impact";

/*
 * Trimmed homepage: mentors come straight after the hero.
 * Sections taken off (still in /components/home, add back any time):
 * PartnerMarquee, Values, HowItWorks, TwoPaths, FaqSection.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <MentorsPreview />
      <StoryIntro />
      <FocusAreas />
      <Spotlight />
      <Impact />
    </>
  );
}
