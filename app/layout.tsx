import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CtaBanner from "@/components/layout/CtaBanner";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Empowering Women. Growing Leaders.`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "women mentorship",
    "African women",
    "women in tech",
    "career development",
    "leadership",
    "Baobabs Women Network",
    "Baobabs",
    "Nigeria",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Empowering Women. Growing Leaders.`,
    description: site.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }],
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7f9" },
    { media: "(prefers-color-scheme: dark)", color: "#3b0a3a" },
  ],
};

// Light is the default theme. Dark is only used if the visitor picked it.
const themeScript = `(function(){try{if(localStorage.getItem('bwn-theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo-mark.png`,
  email: site.email,
  foundingDate: "2021-03",
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "NG" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-svh flex-col">
        {/* Runs before the page becomes interactive, so a saved dark theme applies without a flash. */}
        <Script id="bwn-theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <Script id="bwn-org-jsonld" type="application/ld+json" strategy="beforeInteractive">
          {JSON.stringify(orgJsonLd)}
        </Script>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-on-brand"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
          <CtaBanner />
        </main>
        <Footer />
      </body>
    </html>
  );
}
