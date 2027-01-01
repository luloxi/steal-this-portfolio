"use client";

import Link from "next/link";
import { DemoVideo } from "@/components/demo-video";
import type { HomeProject } from "@/components/personal-projects";
import { useSectionShown } from "@/components/site-order-context";
import { PROJECT_MEDIA } from "@/content/project-media";
import { thumb } from "@/lib/thumbs";
import { blogPostPath } from "@/lib/routes";
import { useLocale } from "@/i18n/locale-provider";
import type { Locale } from "@/i18n/types";

export type HomePost = {
  slug: string;
  slugEn?: string | null;
  publishedAt: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
};

function dateLabel(date: string, locale: Locale) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-AR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(d);
}

export function HomeFeatures({ posts, projects }: { posts: HomePost[]; projects: HomeProject[] }) {
  const { href, locale } = useLocale();
  const lang = locale === "en" ? "en" : "es";
  const blogShown = useSectionShown("blog");
  const projectsShown = useSectionShown("projects");
  return (
    <>
      {blogShown && posts.length > 0 ? (
        <section id="blog" className="ln-section hm-anchor" aria-labelledby="ln-blog">
          <div className="hf-head">
            <h2 id="ln-blog" className="ln-h2">{lang === "en" ? "Latest articles" : "Últimos artículos"}</h2>
            <Link href={href("/blog")} className="ln-explore-link">{lang === "en" ? "See all articles" : "Ver todos los artículos"} ▸</Link>
          </div>
          <ul className={"hf-grid hf-count-" + posts.length}>
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={blogPostPath(lang, p)} className="hf-card hf-post">
                  <time className="hf-date" dateTime={p.publishedAt}>{dateLabel(p.publishedAt, lang)}</time>
                  <h3>{p.title[lang] || p.title.es}</h3>
                  <p>{p.summary[lang] || p.summary.es}</p>
                  <span className="hf-more">{lang === "en" ? "Read article" : "Leer artículo"} <span aria-hidden>▸</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {projectsShown && projects.length > 0 ? (
        <section id="proyectos" className="ln-section hm-anchor" aria-labelledby="ln-home-projects">
          <div className="hf-head">
            <h2 id="ln-home-projects" className="ln-h2">{lang === "en" ? "Featured projects" : "Proyectos destacados"}</h2>
            <Link href={href("/proyectos")} className="ln-explore-link">{lang === "en" ? "See all projects" : "Ver todos los proyectos"} ▸</Link>
          </div>
          <ul className={"hf-grid hf-count-" + projects.length}>
            {projects.map((p) => {
              const media = PROJECT_MEDIA[p.id];
              const text = p.copy[lang]?.title ? p.copy[lang] : p.copy.es;
              return (
                <li key={p.id}>
                  <Link href={href("/proyectos/" + p.id)} className="hf-card">
                    {media ? (
                      <span className="hf-media">
                        {media.kind === "video" ? <DemoVideo name={media.name} label={media.alt[lang]} /> : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={media.src} alt={media.alt[lang]} loading="lazy" decoding="async" />
                        )}
                      </span>
                    ) : null}
                    <span className="hf-body">
                      <span className="hf-title">
                        {p.icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={thumb(p.icon)} alt="" width={28} height={28} loading="lazy" decoding="async" />
                        ) : null}
                        <span>{text.title}</span>
                      </span>
                      <span className="hf-desc">{text.body}</span>
                      <span className="hf-more">{lang === "en" ? "View project" : "Ver proyecto"} <span aria-hidden>▸</span></span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </>
  );
}
