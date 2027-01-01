import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { HomeView } from "@/components/views/home-view";
import { getPublishedPosts } from "@/lib/blog";
import { getPersonalProjects } from "@/lib/personal-projects";
import { homeCopy } from "@/content/home-copy";
import { servicesCopy } from "@/content/services-copy";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/prefs";
import { pathPair } from "@/lib/routes";
import { personLd, serviceLd, websiteLd } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site-settings-db";
import "./home.css";
import "./showcase.css";
import "./landing.css";
import "./service-art.css";

export const dynamic = "force-dynamic";

/** Home share card: fixed service pitch (not the D1 site description). */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { meta } = homeCopy[locale];
  const base = await buildPageMetadata(
    locale,
    pathPair("/"),
    { title: null, description: meta.description },
    { fullTitle: meta.title },
  );
  return { ...base, keywords: meta.keywords };
}

const JOB_TITLE = {
  es: "Researcher en IA y blockchain",
  en: "AI and blockchain researcher",
} as const;
const KNOWS_ABOUT = {
  es: ["Inteligencia artificial", "Blockchain", "Tokenización", "Agentes de IA", "Automatización de procesos", "Asesoría en IA", "Finanzas descentralizadas", "Herramientas internas"],
  en: ["Artificial intelligence", "Blockchain", "Tokenization", "AI agents", "Process automation", "AI advisory", "Decentralized finance", "Internal tools"],
} as const;

/** Landing: starts with the four services, then a short Sobre mí and the closing CTA. */
export default async function HomePage() {
  const [locale, settings] = await Promise.all([getRequestLocale(), getSiteSettings()]);
  const [published, projects] = await Promise.all([
    getPublishedPosts().catch((err) => {
      console.error("[home] blog", err);
      return [];
    }),
    getPersonalProjects().catch((err) => {
      console.error("[home] projects", err);
      return [];
    }),
  ]);
  const posts = published
    .filter((p) => p.published)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, 3)
    .map(({ slug, slugEn, publishedAt, title, summary, coverImage }) => ({ slug, slugEn: slugEn ?? null, publishedAt, title, summary, coverImage }));
  const c = homeCopy[locale];
  const svc = servicesCopy[locale];
  const graph = [
    personLd(settings, locale, JOB_TITLE[locale], [...KNOWS_ABOUT[locale]]),
    websiteLd(settings, locale, c.meta.description),
    serviceLd(settings, locale, { name: svc.title, description: c.meta.description, offers: svc.offers }),
  ];
  return (
    <>
      <JsonLd graph={graph} />
      <HomeView posts={posts} projects={projects} />
    </>
  );
}
