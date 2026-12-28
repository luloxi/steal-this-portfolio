"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { ContactTrigger } from "@/components/contact-modal";
import { DemoVideo } from "@/components/demo-video";
import { PROJECT_MEDIA } from "@/content/project-media";
import { thumb } from "@/lib/thumbs";
import { NewsletterCall, NewsletterForm } from "@/components/newsletter-form";
import { HomeHeader } from "@/components/home-header";
import { CopyText } from "@/components/copy-text";
import { GitHubIcon, InstagramBrandIcon, LinkedInIcon, TelegramIcon, XIcon } from "@/components/icons/social";
import { useSiteSettings } from "@/components/site-settings-context";
import { SERVICE_IDS } from "@/content/home-copy";

/** A featured project on the landing, already picked on the server (visible, with a demo). */
export type HomeProject = {
  id: string;
  icon: string;
  copy: { es: { title: string; body: string }; en: { title: string; body: string } };
};
import { useLocale } from "@/i18n/locale-provider";
import { REFERRALS_ENABLED } from "@/lib/features";

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  x: XIcon,
  instagram: InstagramBrandIcon,
  telegram: TelegramIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

/**
 * Phones: the main button stays at the bottom once the hero is gone,
 * and steps aside from the closing button on (it is already there).
 */
function useStickyCta() {
  const heroRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);
  const [heroOut, setHeroOut] = useState(false);
  const [closingIn, setClosingIn] = useState(false);
  useEffect(() => {
    const hero = heroRef.current;
    const closing = closingRef.current;
    if (!hero || !closing || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroOut(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === closing) setClosingIn(e.isIntersecting || e.boundingClientRect.top < 0);
      }
    });
    io.observe(hero);
    io.observe(closing);
    return () => io.disconnect();
  }, []);
  return { heroRef, closingRef, show: heroOut && !closingIn };
}

/** Scrolling landing page. Theme and language controls stay fixed in the layout. */
export function HomeView({ projects = [] }: { projects?: HomeProject[] }) {
  const { t, href, locale, landing } = useLocale();
  const site = useSiteSettings();
  // Code defaults + edits saved from edit mode (D1 site_copy "landing.*").
  const c = landing.home;
  const m = landing.more;
  const { heroRef, closingRef, show: stickyOn } = useStickyCta();
  const nav: { label: string; to: string; hire?: boolean }[] = [
    { label: m.nav.recipes, to: href("/recetas") },
    { label: m.nav.services, to: href("/servicios") },
    { label: m.nav.about, to: href("/sobre-mi") },
    { label: m.nav.contact, to: href("/contacto") },
    { label: m.nav.hire, to: href("/contacto"), hire: true },
  ];
  // Old links to the removed landing sections land on their pages now.
  useEffect(() => {
    const to = ({ "#blog": "/blog" } as Record<string, string>)[window.location.hash];
    if (to) window.location.replace(href(to));
  }, [href]);
  const socials = [
    ...site.socials.filter((s) => s.id !== "github"),
    ...(site.githubHref ? [{ id: "github", label: "GitHub", href: site.githubHref }] : []),
  ];

  return (
    <div className="hm hm-landing ln">
      <HomeHeader items={nav} label={locale === "es" ? "Secciones" : "Sections"} menuLabel={locale === "es" ? "Menú" : "Menu"} homeHref={href("/")} />
      <main className="hm-main ln-main">
        <header className="ln-hero" ref={heroRef}>
          <div className="ln-hero-text">
            <CopyText as="p" className="ln-kicker" copyKey="landing.home.hero.kicker" value={c.hero.kicker} />
            <CopyText as="h1" className="ln-title" copyKey="landing.home.hero.title" value={c.hero.title} />
            <CopyText as="p" className="ln-lead" copyKey="landing.home.hero.lead" value={c.hero.lead} />
            <div className="ln-actions">
              <ContactTrigger className="hm-cta-link ln-btn" data-testid="hero-cta"><CopyText copyKey="landing.home.hero.ctaHire" value={c.hero.ctaHire} /></ContactTrigger>
              <a href="#como" className="hm-more ln-btn" data-testid="hero-services"><CopyText copyKey="landing.home.hero.ctaServices" value={c.hero.ctaServices} /></a>
            </div>
            <ul className="ln-checks">
              {c.hero.checks.map((x, i) => (
                <li key={i}><CopyText copyKey={`landing.home.hero.checks.${i}`} value={x} /></li>
              ))}
            </ul>
          </div>
        </header>

        <section id="como" className="ln-section hm-anchor" aria-labelledby="ln-method">
          <h2 id="ln-method" className="ln-h2"><CopyText copyKey="landing.home.method.title" value={c.method.title} /></h2>
          <CopyText as="p" className="ln-note" copyKey="landing.home.method.note" value={c.method.note} />
          <ol className="ln-steps ln-method">
            {c.method.steps.map((st, i) => (
              <li key={i} className="ln-step">
                <span className="ln-step-n" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <CopyText as="h3" className="ln-step-title" copyKey={`landing.home.method.steps.${i}.title`} value={st.title} />
                <CopyText as="p" className="ln-step-body" copyKey={`landing.home.method.steps.${i}.body`} value={st.body} />
              </li>
            ))}
          </ol>
        </section>

        <section id="servicios" className="ln-section hm-anchor" aria-labelledby="ln-services">
          <h2 id="ln-services" className="ln-h2"><CopyText copyKey="landing.home.services.title" value={c.services.title} /></h2>
          <CopyText as="p" className="ln-note" copyKey="landing.home.services.note" value={c.services.note} />
          <ol className="ln-services">
            {SERVICE_IDS.map((id, i) => {
              const it = c.services.items[i];
              return (
                <li key={id}>
                  <Link href={`${href("/servicios")}#${id}`} className="ln-service" data-id={id} data-testid={`service-${id}`}>
                    <span className="ln-service-n" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                    <span className="ln-service-text">
                      <CopyText as="h3" className="ln-service-title" copyKey={`landing.home.services.items.${i}.title`} value={it.title} />
                      <CopyText as="p" className="ln-service-body" copyKey={`landing.home.services.items.${i}.body`} value={it.body} />
                    </span>
                    <span className="ln-service-more" aria-hidden>▸</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {projects.length ? (
          <section id="proyectos" className="ln-section hm-anchor" aria-labelledby="ln-projects">
            <h2 id="ln-projects" className="ln-h2"><CopyText copyKey="landing.home.projects.title" value={c.projects.title} /></h2>
            <CopyText as="p" className="ln-note" copyKey="landing.home.projects.note" value={c.projects.note} />
            <ul className="ln-projects">
              {projects.map((p) => {
                const media = PROJECT_MEDIA[p.id];
                const lang = locale === "en" ? "en" : "es";
                const text = p.copy[lang]?.title ? p.copy[lang] : p.copy.es;
                const path = href(`/proyectos/${p.id}`);
                return (
                  <li key={p.id} className="ln-project">
                    {media ? (
                      <Link href={path} className="ln-project-media" aria-label={text.title} tabIndex={-1}>
                        {media.kind === "video" ? (
                          <DemoVideo name={media.name} label={media.alt[lang]} />
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={media.src} alt={media.alt[lang]} width={960} height={600} loading="lazy" decoding="async" className="demo-video" />
                        )}
                      </Link>
                    ) : null}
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
        ) : null}

        <section id="sobre-mi" className="ln-section hm-anchor" aria-labelledby="ln-about">
          <h2 id="ln-about" className="ln-h2"><CopyText copyKey="landing.more.about.title" value={m.about.title} /></h2>
          <div className="ln-about">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatar-portrait.webp" alt={site.legalName} width={600} height={800} loading="lazy" decoding="async" className="ln-about-photo" />
            <div className="ln-about-text">
              <CopyText as="p" className="ln-body" copyKey="landing.more.about.body" value={m.about.body} />
              <Link href={href("/sobre-mi")} className="hm-more ln-btn-sm"><CopyText copyKey="landing.more.about.more" value={m.about.more} /> ▸</Link>
            </div>
          </div>
          <nav className="ln-explore" aria-label={c.explore.title}>
            <CopyText as="span" className="ln-explore-title" copyKey="landing.home.explore.title" value={c.explore.title} />
            {c.explore.items.map((it, i) => (
              <Link key={it.to} href={href(it.to)} className="ln-explore-link">
                <CopyText copyKey={`landing.home.explore.items.${i}.label`} value={it.label} /> ▸
              </Link>
            ))}
          </nav>
        </section>

        <section className="ln-closing" ref={closingRef}>
          <CopyText as="h2" className="ln-closing-title" copyKey="landing.home.end.title" value={c.end.title} />
          <CopyText as="p" className="ln-body" copyKey="landing.home.end.body" value={c.end.body} />
          <ContactTrigger className="hm-cta-link ln-btn" data-testid="closing-cta"><CopyText copyKey="landing.home.end.cta" value={c.end.cta} /></ContactTrigger>
        </section>

        <p className="hm-agents">
          <CopyText copyKey="landing.home.agents.lead" value={c.agents.lead} />{" "}
          <a href="/llms.txt" className="hm-agents-link"><CopyText copyKey="landing.home.agents.link" value={c.agents.link} /></a>
        </p>
      </main>

      <div className={stickyOn ? "ln-sticky is-on" : "ln-sticky"} aria-hidden={!stickyOn}>
        <ContactTrigger className="hm-cta-link ln-btn" tabIndex={stickyOn ? 0 : -1} data-testid="sticky-cta">{c.hero.ctaHire}</ContactTrigger>
      </div>
      <footer className="hm-footer">
        <NewsletterForm />
        <NewsletterCall />
        <nav className="hm-footer-links" aria-label="Social">
          <Link href={href("/recetas")} className="hm-footer-blog"><CopyText copyKey="landing.home.footer.recipes" value={c.footer.recipes} /></Link>
          <Link href={href("/servicios")} className="hm-footer-blog"><CopyText copyKey="landing.home.footer.services" value={c.footer.services} /></Link>
          <Link href={href("/proyectos")} className="hm-footer-blog">{t.sections.projects}</Link>
          <Link href={href("/blog")} className="hm-footer-blog"><CopyText copyKey="landing.home.footer.blog" value={c.footer.blog} /></Link>
          {REFERRALS_ENABLED ? <Link href={href("/referidos")} className="hm-footer-blog"><CopyText copyKey="landing.home.footer.referrals" value={c.footer.referrals} /></Link> : null}
          {socials.map((s) => {
            const Icon = socialIcons[s.id];
            return (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className="hm-social" aria-label={s.label} title={s.label}>
                {Icon ? <Icon className="hm-social-icon" /> : s.label}
              </a>
            );
          })}
        </nav>
        <a className="hm-steal" href="https://github.com/luloxi/steal-this-portfolio" target="_blank" rel="noopener noreferrer">
          <GitHubIcon className="hm-steal-icon" />
          {t.ui.stealPortfolio}
        </a>
      </footer>
    </div>
  );
}
