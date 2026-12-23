import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/personal";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: siteUrl, fr: `${siteUrl}/fr` };
  return Object.values(languages).map((url) => ({
    url,
    lastModified: new Date(),
    changeFrequency: "monthly",
    alternates: { languages },
  }));
}
