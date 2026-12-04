import Image from "next/image";
import Container from "@/components/ui/Container";
import Kicker from "@/components/ui/Kicker";
import { partnerGroups } from "@/content/site";
import { partnerImages } from "@/lib/images";

function Row({ group, reverse }: { group: (typeof partnerGroups)[number]; reverse?: boolean }) {
  const items = [...group.logos, ...group.logos, ...group.logos];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div
        className={`flex w-max gap-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ ["--marquee-duration" as string]: "38s" }}
      >
        {[...items, ...items].map((logo, i) => (
          <div
            key={i}
            className="flex h-20 w-48 shrink-0 items-center justify-center gap-3 rounded-2xl border border-line bg-white px-5 shadow-soft"
            aria-hidden={i >= group.logos.length ? true : undefined}
          >
            <Image
              src={partnerImages[logo.image as keyof typeof partnerImages]}
              alt={i < group.logos.length ? `${logo.label} partner logo` : ""}
              className="max-h-12 w-auto max-w-[8.5rem] object-contain"
              sizes="140px"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PartnerMarquee() {
  return (
    <section className="border-b border-line bg-card py-14 transition-colors duration-500" aria-label="Partners">
      <Container>
        <div className="text-center">
          <Kicker>Backed by organisations in finance and media</Kicker>
        </div>
      </Container>
      <div className="mt-8 space-y-4">
        <Row group={partnerGroups[0]} />
        <Row group={partnerGroups[1]} reverse />
      </div>
    </section>
  );
}
