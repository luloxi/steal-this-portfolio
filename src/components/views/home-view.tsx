"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { ContactTrigger } from "@/components/contact-modal";
import { NewsletterCall, NewsletterForm } from "@/components/newsletter-form";
import { CopyText } from "@/components/copy-text";
import { HomeFeatures, type HomePost } from "@/components/home-features";
import type { HomeProject } from "@/components/personal-projects";
import { GitHubIcon, InstagramBrandIcon, LinkedInIcon, TelegramIcon, XIcon } from "@/components/icons/social";
import { useSiteSettings } from "@/components/site-settings-context";
import { SERVICE_IDS } from "@/content/home-copy";
import { ServiceArt } from "@/components/landing-visuals";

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
 * Phones: the existing contact button appears after the first section
 * and steps aside when the footer is reached.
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
export function HomeView({ posts = [], projects = [] }: { posts?: HomePost[]; projects?: HomeProject[] } = {}) {
  const { t, href, landing } = useLocale();
  const site = useSiteSettings();
  // Code defaults + edits saved from edit mode (D1 site_copy "landing.*").
  const c = landing.home;
  const m = landing.more;
  const { heroRef, closingRef, show: stickyOn } = useStickyCta();
  // Fallback when the corresponding landing section has no visible content.
  useEffect(() => {
    if (window.location.hash === "#blog" && !document.getElementById("blog")) window.location.replace(href("/blog"));
    if (window.location.hash === "#proyectos" && !document.getElementById("proyectos")) window.location.replace(href("/sobre-mi") + "#proyectos");
  }, [href]);
  const socials = [
    ...site.socials.filter((s) => s.id !== "github"),
    ...(site.githubHref ? [{ id: "github", label: "GitHub", href: site.githubHref }] : []),
  ];

  const isEn = t.sections.projects === "Projects";
  const heroTitle = site.legalName || "Lulox";
  const heroLead = isEn
    ? "AI and blockchain researcher. I help you figure out what works, what doesn't, and how to put it into practice."
    : "Researcher en IA y blockchain. Te ayudo a entender qué sirve, qué no y cómo llevarlo a la práctica.";
  const heroExplore = isEn ? "See how I can help" : "Ver en qué te puedo ayudar";

  return (
    <div className="hm hm-landing ln">
      <main className="hm-main ln-main">
        <section className="ln-hero-welcome" aria-label={heroTitle} ref={heroRef}>
          <div className="ln-hero-inner">
            <h1 className="ln-hero-name">{heroTitle}</h1>
            <p className="ln-hero-sub">{heroLead}</p>
            <div className="ln-hero-actions">
              <a href="#servicios" className="ln-hero-link">{heroExplore} <span aria-hidden>↓</span></a>
              <ContactTrigger className="hm-cta-link ln-btn">{c.hero.ctaHire}</ContactTrigger>
            </div>
          </div>
        </section>

        <section id="servicios" className="ln-section hm-anchor" aria-label={c.services.title}>
          <CopyText as="h2" className="ln-h2" copyKey="landing.home.services.title" value={c.services.title} />
          <ol className="ln-services">
            {SERVICE_IDS.map((id, i) => {
              const it = c.services.items[i];
              return (
                <li key={id}>
                  <Link href={`${href("/servicios")}#${id}`} className="ln-service" data-id={id} data-testid={`service-${id}`}>
                    <span className="ln-service-art" aria-hidden><ServiceArt id={id} /></span>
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

        <HomeFeatures posts={posts} projects={projects} />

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
        </section>

      </main>

      <div className={stickyOn ? "ln-sticky is-on" : "ln-sticky"} aria-hidden={!stickyOn}>
        <ContactTrigger className="hm-cta-link ln-btn" tabIndex={stickyOn ? 0 : -1} data-testid="sticky-cta">{c.hero.ctaHire}</ContactTrigger>
      </div>
      <footer className="hm-footer" ref={closingRef}>
        <NewsletterForm footer />
        <nav className="hm-footer-links" aria-label="Social">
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
        <div className="hm-footer-actions">
        <NewsletterCall />
        <a className="hm-steal" href="https://github.com/luloxi/steal-this-portfolio" target="_blank" rel="noopener noreferrer">
          <GitHubIcon className="hm-steal-icon" />
          {t.ui.stealPortfolio}
        </a>
        </div>
      </footer>
        <p className="hm-agents">
          <CopyText copyKey="landing.home.agents.lead" value={c.agents.lead} />{" "}
          <a href="/llms.txt" className="hm-agents-link"><CopyText copyKey="landing.home.agents.link" value={c.agents.link} /></a>
        </p>
    </div>
  );
}
