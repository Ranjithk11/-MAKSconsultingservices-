import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { siteUrl, social, studio } from "@/content/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${studio.scheme} · ${studio.city}`,
    template: `%s · ${studio.short}`,
  },
  description: `${studio.name} in ${studio.city}: digital services, financial advice, business strategy, digital investments, websites and IT, marketing, staffing, and layout design.`,
  openGraph: {
    title: studio.scheme,
    description: `Eight services from ${studio.name} in ${studio.city}. Each service has its own page.`,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/maklog2.png",
        alt: studio.scheme,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: studio.scheme,
    description: `Eight services from ${studio.name} in ${studio.city}.`,
    images: ["/images/maklog2.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: studio.name,
  url: siteUrl,
  email: studio.email,
  telephone: `+${studio.phoneE164}`,
  sameAs: social.map((item) => item.href),
  areaServed: "IN",
  address: {
    "@type": "PostalAddress",
    addressLocality: studio.city,
    addressRegion: studio.region,
    addressCountry: "IN",
  },
  description:
    `${studio.name} in ${studio.city}. Digital services, financial advice, business strategy, digital investments, websites and IT, marketing, staffing, and layout design.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
