import Link from "next/link";
import Logo from "@/components/ui/Logo";
import CopyEmail from "@/components/ui/CopyEmail";
import Container from "@/components/ui/Container";
import { navLinks, site } from "@/content/site";

const getInvolved = [
  { label: "Apply as a mentee", href: "/join" },
  { label: "Become a mentor", href: "/mentors#become-a-mentor" },
  { label: "Partner with us", href: "/get-involved" },
  { label: "Baobab Digital Futures", href: "/programmes#digital-futures" },
  { label: "Questions & answers", href: "/programmes#faq" },
  { label: "Member log in", href: "/login" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-band-2 text-on-band-muted">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-magenta/20 blur-3xl" aria-hidden="true" />
      <Container className="relative pb-10 pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo onDark />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
              A mentorship community helping young African women build careers, businesses and lives of purpose. We have
              been growing one cohort at a time since {site.founded}.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.95rem] transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Get involved</p>
            <ul className="mt-5 space-y-3">
              {getInvolved.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.95rem] transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Say hello</p>
            <a
              href={`mailto:${site.email}`}
              className="font-display mt-5 block break-words text-2xl leading-snug text-white transition-colors hover:text-blush"
            >
              {site.email}
            </a>
            <CopyEmail tone="dark" className="mt-5" />
            <p className="mt-6 text-sm">
              Based in {site.city}, {site.country}, and working with women across Nigeria and beyond.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="text-white/60">{site.domain}</p>
        </div>
      </Container>

    </footer>
  );
}
