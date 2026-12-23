import type { Metadata, Viewport } from "next";
import { Chakra_Petch, IBM_Plex_Sans } from "next/font/google";
import { content, type Lang } from "@/data/content";
import { personalInfo, siteUrl } from "@/data/personal";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const fontClasses = `${chakra.variable} ${plex.variable}`;

export const viewport: Viewport = { themeColor: "#12142b" };

const pathFor: Record<Lang, string> = { en: "/", fr: "/fr" };

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: title }];
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: personalInfo.name, url: personalInfo.github }],
    creator: personalInfo.name,
    alternates: {
      canonical: pathFor[lang],
      languages: { en: "/", fr: "/fr", "x-default": "/" },
    },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      title,
      description,
      url: pathFor[lang],
      siteName: personalInfo.name,
      images,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** Shared root document. Each language has its own root layout so <html lang> is correct. */
export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalInfo.name,
    description: content[lang].meta.description,
    url: siteUrl,
    affiliation: { "@type": "CollegeOrUniversity", name: "East West University" },
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    knowsLanguage: ["en", "bn", "fr"],
    sameAs: [personalInfo.github, personalInfo.linkedin],
  };
  return (
    <html lang={lang} className={fontClasses} data-scroll-behavior="smooth">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
