import Hero from "@/components/home/Hero";
import MentorsPreview from "@/components/home/MentorsPreview";
import StoryIntro from "@/components/home/StoryIntro";
import FocusAreas from "@/components/home/FocusAreas";

/*
 * Trimmed homepage: hero, mentors, story and focus areas, then the banner.
 * Sections taken off (still in /components/home, add back any time):
 * PartnerMarquee, Values, Spotlight, HowItWorks, Impact, TwoPaths, FaqSection.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <MentorsPreview />
      <StoryIntro />
      <FocusAreas />
    </>
  );
}
