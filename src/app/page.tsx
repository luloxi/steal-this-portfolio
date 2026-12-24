import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { HomeView } from "@/components/views/home-view";
import { homeCopy } from "@/content/home-copy";
import { PROJECT_MEDIA } from "@/content/project-media";
import type { HomeProject } from "@/components/views/home-view";
import { getProjects } from "@/lib/projects-db";
import { projectBody, projectTitle } from "@/lib/projects";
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

/**
 * Landing: hero on starting from the goal, Objetivo / Proceso / Feedback real, the four services,
 * real projects with demos, a short Sobre mí, links to blog and recipes, closing CTA. The detail and the FAQ live on /servicios.
 */
/** Featured on the landing, in this order. Only visible projects that have a demo. */
const LANDING_PROJECT_IDS = ["cename", "garpen", "malito"] as const;

export default async function HomePage() {
  const [locale, settings, all] = await Promise.all([getRequestLocale(), getSiteSettings(), getProjects()]);
  const projects: HomeProject[] = LANDING_PROJECT_IDS.flatMap((id) => {
    const p = all.find((x) => x.id === id && x.visible);
    if (!p || !PROJECT_MEDIA[p.id]) return [];
    return [{
      id: p.id,
      icon: p.icon,
      copy: {
        es: { title: projectTitle(p, "es"), body: projectBody(p, "es") },
        en: { title: projectTitle(p, "en"), body: projectBody(p, "en") },
      },
    }];
  });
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
      <HomeView projects={projects} />
    </>
  );
}
