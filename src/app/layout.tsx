import type { Metadata, Viewport } from "next";
import { homeCopy } from "@/content/home-copy";
import { Orbitron, Space_Grotesk } from "next/font/google";
import { CosmicBg } from "@/components/cosmic-bg";
import { SiteControls } from "@/components/site-controls";
import { SiteHeader } from "@/components/home-header";
import { LocaleProvider } from "@/i18n/locale-provider";
import { getRequestLocale, getServerPrefs } from "@/lib/prefs";
import { getCopyOverrides } from "@/lib/site-copy";
import { getViewer } from "@/lib/viewer";
import { AdminProvider } from "@/components/admin-context";
import { SiteOrderProvider } from "@/components/site-order-context";
import { AdminPanel } from "@/components/admin-panel";
import { SiteSettingsProvider } from "@/components/site-settings-context";
import { ContactModalProvider } from "@/components/contact-modal";
import { NewsletterPrompt } from "@/components/newsletter-modal";
import { NEWSLETTER_PROMPT_ENABLED } from "@/lib/features";
import { getSiteOrder } from "@/lib/site-order";
import { PREFS_HEAD_SCRIPT } from "@/lib/prefs-shared";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { buildPageMetadata } from "@/lib/page-metadata";
import { pathPair } from "@/lib/routes";
import { descriptionFor, themeCss } from "@/lib/site-settings";
import { getSiteSettings } from "@/lib/site-settings-db";
import { localizedOgImage } from "@/lib/seo";
import "./globals.css";
import "./buttons.css";
import "./site-header.css";
import "./contact-modal.css";
import "./newsletter.css";
import "./metro.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

function siteUrl(fallback: string) {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return fallback;
}

/** Spanish tells: accents/ñ, the word "IA", or common Spanish connectors. */
const isEnglishKeyword = (k: string) => !/[áéíóúñ]|\bIA\b|\b(de|del|a medida|herramientas|para)\b/i.test(k);

export async function generateMetadata(): Promise<Metadata> {
  const [locale, settings] = await Promise.all([getRequestLocale(), getSiteSettings()]);
  const description = descriptionFor(settings, locale);
  const base: Metadata = {
    metadataBase: new URL(siteUrl(settings.url)),
    title: { default: settings.name, template: `%s | ${settings.name}` },
    description,
    applicationName: settings.name,
    manifest: "/manifest.v5.webmanifest",
    icons: {
      icon: [
        { url: "/icons/favicon.v5.ico", sizes: "any" },
        { url: "/icons/favicon-32.v5.png", type: "image/png", sizes: "32x32" },
        { url: "/icons/favicon-48.v5.png", type: "image/png", sizes: "48x48" },
      ],
      shortcut: "/icons/favicon.v5.ico",
      apple: [{ url: "/icons/apple-touch-icon-180.v5.png", type: "image/png", sizes: "180x180" }],
    },
    authors: [{ name: settings.legalName, url: settings.url }],
    creator: settings.name,
    // The D1 keyword list mixes Spanish and English; /en only gets English terms.
    keywords: locale === "en" ? [...new Set([...homeCopy.en.meta.keywords, ...settings.keywords.filter(isEnglishKeyword)])] : settings.keywords,
    openGraph: {
      type: "website",
      locale: "es_AR",
      alternateLocale: ["en_US"],
      siteName: settings.name,
      title: settings.name,
      description,
      url: "/",
      images: [{ url: new URL(localizedOgImage(settings.ogImage, locale), settings.url).href, width: 1200, height: 630, alt: settings.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.name,
      description,
      images: [new URL(localizedOgImage(settings.ogImage, locale), settings.url).href],
      creator: settings.xHandle,
      site: settings.xHandle,
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    // Search Console / Bing Webmaster HTML-tag verification: plain Worker vars (not secrets), set only when used.
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
      ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
    },
  };
  const home = await buildPageMetadata(locale, pathPair("/"), { title: null, description });
  return { ...base, ...home, title: base.title };
}

export async function generateViewport(): Promise<Viewport> {
  const settings = await getSiteSettings();
  return {
    themeColor: [
      { media: "(prefers-color-scheme: dark)", color: settings.themeColorDark },
      { media: "(prefers-color-scheme: light)", color: settings.themeColorLight },
    ],
    width: "device-width",
    initialScale: 1,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Per-request: language from the URL (proxy.ts header), theme from its cookie (else dark).
  const [{ locale, theme }, cachedOverrides, viewer, order, settings] = await Promise.all([
    getServerPrefs(),
    getCopyOverrides(),
    getViewer(),
    getSiteOrder(),
    getSiteSettings(),
  ]);
  // Admin = allowlisted Google account; any other session is a plain user (the referrals panel, when that program is on).
  const isAdmin = viewer?.isAdmin === true;
  // The owner edits from what is in D1 right now; visitors read the cached copy (up to a minute old).
  const overrides = isAdmin ? await getCopyOverrides(true) : cachedOverrides;
  // Project titles for the admin panel (admin only: visitors never pay for this read).
  let projectLabels: Record<string, { es: string; en: string }> = {};
  if (isAdmin) {
    const { getProjects } = await import("@/lib/projects-db");
    projectLabels = Object.fromEntries(
      (await getProjects()).map((p) => [p.id, { es: p.copy.es.title, en: p.copy.en.title }]),
    );
  }
  return (
    <html
      lang={locale}
      data-ssr-locale={locale}
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${orbitron.variable} ${theme} h-full`}
      style={{ colorScheme: theme === "light" ? "only light" : "dark" }}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_HEAD_SCRIPT }} />
      </head>
      <body
        className={`${spaceGrotesk.className} relative min-h-full`}
        suppressHydrationWarning
      >
        <style dangerouslySetInnerHTML={{ __html: themeCss(settings) }} />
        <SiteSettingsProvider value={settings}>
          <ThemeProvider initialTheme={theme}>
            <LocaleProvider initialLocale={locale} overrides={overrides}>
              <ContactModalProvider>
                <CosmicBg />
                <AdminProvider isAdmin={isAdmin} signedIn={Boolean(viewer)}>
                  <SiteControls signedIn={Boolean(viewer)} image={viewer?.image} name={viewer?.name} />
                  <SiteOrderProvider initial={order}>
                    <SiteHeader />
                    <div className="relative z-10">{children}</div>
                    {isAdmin ? <AdminPanel projectLabels={projectLabels} /> : null}
                    {NEWSLETTER_PROMPT_ENABLED ? <NewsletterPrompt /> : null}
                  </SiteOrderProvider>
                </AdminProvider>
              </ContactModalProvider>
            </LocaleProvider>
          </ThemeProvider>
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
