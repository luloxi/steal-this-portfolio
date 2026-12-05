import type { Metadata } from "next";
import { servicesCopy } from "@/content/services-copy";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/prefs";
import { pathPair } from "@/lib/routes";
import { getSiteSettings } from "@/lib/site-settings-db";

/** Own share card per language (public/og-services-es.jpg, og-services-en.jpg): the four motifs. */
export async function generateMetadata(): Promise<Metadata> {
  const [locale, s] = await Promise.all([getRequestLocale(), getSiteSettings()]);
  const { title, description } = servicesCopy[locale].meta;
  return buildPageMetadata(locale, pathPair("/servicios"), { title, description }, { images: [new URL(`/og-services-${locale}.jpg`, s.url).href] });
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
