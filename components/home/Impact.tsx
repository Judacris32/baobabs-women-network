import Image from "next/image";
import { MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { stats } from "@/content/site";
import { photos } from "@/lib/images";

export default function Impact({ tone = "card" }: { tone?: "page" | "soft" | "card" }) {
  const [reached, mentored, since, fieldsStat] = stats;
  return (
    <Section tone={tone} id="impact">
      <Container>
        <SectionHeading
          label="Our impact"
          title="Numbers with"
          accent="names behind them."
          intro="Behind every number is a woman who joined a session, a call or a cohort and kept coming back."
        />

        <Stagger className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {[
            { s: reached, img: photos.statParticipants, alt: "Two young women collaborating on a laptop" },
            { s: mentored, img: photos.statMentored, alt: "A smiling young woman at a mentorship session" },
          ].map(({ s, img, alt }, i) => (
            <StaggerItem key={s.label} className={`lg:row-span-2 ${i === 0 ? "lg:col-span-2" : ""}`}>
              <article className="group relative isolate flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-deep-plum p-8 shadow-soft sm:min-h-[26rem]">
                <Image
                  src={img}
                  alt={alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="-z-20 object-cover object-[center_30%] transition-transform duration-1000 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-deep-plum via-deep-plum/55 to-transparent" aria-hidden="true" />
                <p className="font-display text-6xl text-white sm:text-7xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-lg font-semibold text-gold">{s.label}</p>
                <p className="mt-1 max-w-xs text-white/85">{s.caption}</p>
              </article>
            </StaggerItem>
          ))}
          <StaggerItem>
            <article className="flex h-full flex-col justify-between rounded-[1.75rem] bg-gold p-8 shadow-soft">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-plum-ink/80">{since.label}</p>
              <div>
                <p className="font-display text-6xl text-plum-ink">{since.value}</p>
                <p className="mt-2 text-plum-ink/85">{since.caption}</p>
              </div>
            </article>
          </StaggerItem>
          <StaggerItem>
            <article className="flex h-full flex-col justify-between rounded-[1.75rem] bg-plum p-8 shadow-soft dark:bg-grape">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blush">{fieldsStat.label}</p>
              <div>
                <p className="font-display text-6xl text-white">
                  <CountUp value={fieldsStat.value} suffix={fieldsStat.suffix} />
                </p>
                <p className="mt-2 text-mist/85">{fieldsStat.caption}</p>
              </div>
            </article>
          </StaggerItem>
        </Stagger>

        <Reveal className="mt-5">
          <div className="flex flex-col items-center gap-4 rounded-[1.75rem] border border-line bg-card px-8 py-7 text-center shadow-soft sm:flex-row sm:text-left">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tint text-brand-ink">
              <MapPin className="h-5 w-5" />
            </span>
            <p className="text-muted">
              <span className="font-display text-xl text-heading">Nigeria and beyond. </span>
              We are raising a new wave of women ready to shape the future, and every cohort takes us a little further.
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
