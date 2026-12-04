"use client";

import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CopyEmail from "@/components/ui/CopyEmail";
import Kicker from "@/components/ui/Kicker";
import BrandOrbit from "@/components/ui/BrandOrbit";
import { Reveal } from "@/components/ui/Reveal";

const HIDE_ON = ["/contact", "/join", "/login", "/signup"];


export default function CtaBanner() {
  const pathname = usePathname();
  if (HIDE_ON.some((p) => pathname.startsWith(p))) return null;

  return (
    <section className="bg-page pb-20 pt-6 transition-colors duration-500 sm:pb-28">
      <Container>
        <Reveal>
          <div className="bg-berry relative isolate overflow-hidden rounded-[2.5rem] shadow-lift ring-1 ring-white/10">
            {/* decorative rings */}
            <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/[0.04]" aria-hidden="true" />
            <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full border-[30px] border-gold/[0.07]" aria-hidden="true" />
            <div className="bg-dots absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(90deg,#000,transparent_60%)]" aria-hidden="true" />

            <div className="grid grid-cols-1 items-center lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative px-7 py-16 text-center sm:px-12 sm:py-20 lg:py-24 lg:pl-16 lg:pr-6 lg:text-left">
                <Kicker tone="dark">Your seat is waiting</Kicker>
                <h2 className="font-display mt-6 text-4xl leading-[1.05] text-white sm:text-5xl lg:text-[3.6rem]">
                  Nobody should have to <span className="accent-glow">build alone.</span>
                </h2>
                <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/85 lg:mx-0">
                  Whether you&apos;re here to grow or here to give, there&apos;s a place for you at our table. Come and be part of
                  what we&apos;re building.
                </p>
                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                  <Button href="/join" variant="gold">
                    Join the network
                  </Button>
                  <Button href="/get-involved" variant="glass">
                    Partner with us
                  </Button>
                  <CopyEmail tone="dark" />
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-sm px-7 pb-14 lg:max-w-none lg:px-0 lg:py-10 lg:pr-10">
                <BrandOrbit variant="dark" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
