import Image from "next/image";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import Kicker from "@/components/ui/Kicker";

const perks = [
  "Track your applications and cohort updates",
  "Save masterclasses and resources you love",
  "Connect with mentors and peers in one place",
];

/** Split layout for the log in and sign up pages: brand story left, form right. */
export default function AuthShell({ title, accent, intro, children }: { title: string; accent: string; intro: string; children: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-page pb-16 pt-28 sm:pt-32">
      <div className="bg-dots pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
        {/* brand panel */}
        <aside className="bg-berry relative hidden overflow-hidden rounded-[2.25rem] p-10 text-white shadow-lift lg:flex lg:flex-col xl:p-12">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/[0.05]" aria-hidden="true" />
          <Image
            src="/logo-mark-light.png"
            alt=""
            width={483}
            height={486}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-16 h-80 w-80 opacity-[0.08]"
          />
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lift">
              <Image src="/logo-mark.png" alt="Baobabs Women Network logo" width={483} height={486} className="h-10 w-10" />
            </span>
            <span className="font-display text-xl leading-none">
              Baobabs
              <span className="mt-1 block font-sans text-[0.62rem] font-bold uppercase tracking-[0.26em] text-blush">Women Network</span>
            </span>
          </div>
          <div className="mt-auto pt-16">
            <Kicker tone="dark">Member space</Kicker>
            <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.08] xl:text-5xl">
              Your growth, <span className="accent-glow">all in one place.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">
              Your Baobabs account brings your mentors, cohort and learning together, so you can focus on growing.
            </p>
            <ul className="mt-8 space-y-3.5">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/90">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-plum-ink">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <figure className="mt-10 rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-sm">
              <blockquote className="font-display text-lg italic leading-snug text-white">
                &ldquo;Like the baobab tree, we are laying strong roots today so that generations of women can thrive tomorrow.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">The Baobabs philosophy</figcaption>
            </figure>
          </div>
        </aside>

        {/* form panel */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-xl rounded-[2.25rem] border border-line bg-card p-7 shadow-lift sm:p-10 xl:p-12">
            <h1 className="font-display text-[2.2rem] font-semibold leading-tight tracking-[-0.02em] text-heading sm:text-[2.6rem]">
              {title} <span className="accent-marker">{accent}</span>
            </h1>
            <p className="mt-3 text-muted">{intro}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
