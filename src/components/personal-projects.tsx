"use client";

import Link from "next/link";
import { CopyText } from "@/components/copy-text";
import { thumb } from "@/lib/thumbs";
import { useLocale } from "@/i18n/locale-provider";

/** Featured projects moved from the landing (visible, with a demo). */
export type HomeProject = {
  id: string;
  icon: string;
  copy: { es: { title: string; body: string }; en: { title: string; body: string } };
};

export function PersonalProjects({ projects }: { projects: HomeProject[] }) {
  const { href, locale, landing } = useLocale();
  const c = landing.home;
  if (!projects.length) return null;
  return (
<div className="ln personal-projects">
<section id="proyectos" className="ln-section hm-anchor" aria-labelledby="ln-projects">
  <h2 id="ln-projects" className="ln-h2">{locale === "en" ? "My personal projects" : "Mis proyectos personales"}</h2>
  <ul className="ln-projects">
    {projects.map((p) => {
      const lang = locale === "en" ? "en" : "es";
      const text = p.copy[lang]?.title ? p.copy[lang] : p.copy.es;
      const path = href(`/proyectos/${p.id}`);
      return (
        <li key={p.id} className="ln-project">
          <h3 className="ln-project-title">
            {p.icon ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb(p.icon)} alt="" width={24} height={24} loading="lazy" decoding="async" className="ln-project-icon" />
            ) : null}
            <Link href={path} className="ln-project-link">{text.title}</Link>
          </h3>
          <p className="ln-project-body">{text.body}</p>
        </li>
      );
    })}
  </ul>
  <Link href={href("/proyectos")} className="ln-recipe-link"><CopyText copyKey="landing.home.projects.more" value={c.projects.more} /> ▸</Link>
</section>
</div>
  );
}
