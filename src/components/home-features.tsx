"use client";

import Link from "next/link";
import { DemoVideo } from "@/components/demo-video";
import { ProjectLinks, type HomeProject } from "@/components/personal-projects";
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
  coverImage?: string;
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
            <h2 id="ln-blog" className="ln-h2">Blog</h2>
            <Link href={href("/blog")} className="ln-explore-link">{lang === "en" ? "See all articles" : "Ver todos los artículos"} ▸</Link>
          </div>
          <ul className={"hf-grid hf-count-" + posts.length}>
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={blogPostPath(lang, p)} className="hf-card hf-post">
                  <span className="hf-thumb" aria-hidden>
                    {p.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.coverImage} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z" />
                        <path d="M4 17a3 3 0 0 1 3-3h12M8 8h7M8 11h5" />
                      </svg>
                    )}
                  </span>
                  <span className="hf-post-text">
                    <time className="hf-date" dateTime={p.publishedAt}>{dateLabel(p.publishedAt, lang)}</time>
                    <h3>{p.title[lang] || p.title.es}</h3>
                    {(p.summary[lang] || p.summary.es) ? (
                      <p className="hf-post-excerpt">{p.summary[lang] || p.summary.es}</p>
                    ) : null}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {projectsShown && projects.length > 0 ? (
        <section id="proyectos" className="ln-section hm-anchor" aria-labelledby="ln-home-projects">
          <div className="hf-head">
            <h2 id="ln-home-projects" className="ln-h2">{lang === "en" ? "Projects" : "Proyectos"}</h2>
            <Link href={href("/proyectos")} className="ln-explore-link">{lang === "en" ? "See all projects" : "Ver todos los proyectos"} ▸</Link>
          </div>
          <ul className={"hf-grid hf-count-" + projects.length}>
            {projects.map((p) => {
              const media = PROJECT_MEDIA[p.id];
              const text = p.copy[lang]?.title ? p.copy[lang] : p.copy.es;
              return (
                <li key={p.id}>
                  <article className="hf-card hf-project">
                    {media ? (
                      <Link href={href("/proyectos/" + p.id)} className="hf-media" tabIndex={-1} aria-hidden>
                        {media.kind === "video" ? <DemoVideo name={media.name} label={media.alt[lang]} /> : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={media.src} alt="" loading="lazy" decoding="async" />
                        )}
                      </Link>
                    ) : null}
                    <div className="hf-body">
                      <h3 className="hf-title">
                        {p.icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={thumb(p.icon)} alt="" width={28} height={28} loading="lazy" decoding="async" />
                        ) : null}
                        <Link href={href("/proyectos/" + p.id)} className="hf-project-link">{text.title}</Link>
                      </h3>
                      <p className="hf-desc">{text.body}</p>
                      <ProjectLinks project={p} lang={lang} />
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </>
  );
}
