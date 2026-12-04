import Image from "next/image";
import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import { heroes } from "@/lib/images";
import { heroImages } from "@/content/site";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-deep-plum px-5 py-32 text-center">
      <Image src={heroes.notFound} alt={heroImages.notFound.alt} fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover " style={{ objectPosition: heroImages.notFound.position }} />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-deep-plum/75 via-deep-plum/35 to-deep-plum/85" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgb(42_7_41/0.62)_0%,rgb(42_7_41/0.28)_60%,transparent_100%)]" aria-hidden="true" />
      <div className="hero-text max-w-2xl">
        <Kicker tone="dark">Page not found</Kicker>
        <h1 className="font-display mt-6 text-5xl leading-[1.05] text-white sm:text-7xl">
          This path hasn&apos;t <span className="accent-glow">grown yet.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-white/80">
          The page you&apos;re looking for may have moved. Let&apos;s get you back to somewhere useful.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="gold">
            Back to home
          </Button>
          <Button href="/contact" variant="glass">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
