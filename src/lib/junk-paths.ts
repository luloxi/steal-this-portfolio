/**
 * Scanner probes (/.env, /%2F.github, /wp-login.php, /aws_credentials.ini ...)
 * never match a real page. Sending them through Next costs a full 404 render plus
 * the proxy's D1 lookups, and a burst of them blew the free-plan CPU limit
 * (Cloudflare "Workers CPU limit exceeded"). worker.ts answers them with a tiny 404 instead.
 *
 * Two checks, both on the decoded path:
 * 1. Known probe shapes (dotfiles, .php/.env/.sql..., traversal encodings).
 * 2. Anything that is not a real route, redirect, API route or asset folder of this
 *    site (allowlist below). Scanners encode dots as %2e (/%2eenv, /a%2ephp), which
 *    URL.pathname keeps encoded, and probe extension-less paths (/wp-json/...,
 *    /metrics, /api/keys). Both slipped past check 1 and rendered the Next 404.
 *
 * When adding a page, redirect, API route or public folder, add it to the allowlist
 * (tests/junk-paths.test.mts checks every route file under src/app).
 */

// Files a scanner looks for. Nothing in this site serves them.
const PROBE_EXT = /\.(?:php\d?|aspx?|jspx?|cgi|env|ini|ya?ml|bak|old|orig|sql|sqlite3?|db|git|conf|config|toml|pem|key|crt|log|zip|tar|gz|tgz|rar|7z|swp|sh|py|rb|pl|exe)$/i;

// Generic data/script extensions: junk too, except the few real ones below.
const DATA_EXT = /\.(?:json|js|mjs|map|xml|txt)$/i;
const REAL_FILES = new Set(["/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt", "/manifest.json", "/88122ce8cd37db3af6eeafb0da97d33f.txt", "/BUILD_ID"]);

// Paths where user content or build output lives: never judged by extension.
const SKIP_PREFIXES = ["/.well-known/", "/_next/", "/media/", "/projects/", "/orgs/", "/audio/"];

/**
 * Percent-decodes up to three times (so %252e -> %2e -> "."), the way a server
 * that normalizes its paths would see it. null when a sequence is malformed
 * (/%E0%A4%A, /%zz): no real URL of this site looks like that.
 */
export function decodePath(pathname: string): string | null {
  let p = pathname;
  for (let i = 0; i < 3 && p.includes("%"); i++) {
    try {
      const next = decodeURIComponent(p);
      if (next === p) break;
      p = next;
    } catch {
      return null;
    }
  }
  return p;
}

function isProbeShape(pathname: string): boolean {
  // Encoded slashes, backslashes, NULs and double encoding (%252f): traversal probes.
  if (/%(?:2f|5c|00|25)/i.test(pathname)) return true;

  const segments = pathname.split("/");
  // Dotfiles and dot-directories (/.git/config, /.env, /.github), but not /.well-known/.
  for (const seg of segments) {
    if (seg.startsWith(".") && seg !== ".well-known" && seg.length > 1) return true;
  }

  if (SKIP_PREFIXES.some((p) => pathname.startsWith(p))) return false;
  if (PROBE_EXT.test(pathname)) return true;
  if (DATA_EXT.test(pathname) && !REAL_FILES.has(pathname)) return true;
  return false;
}

// ----- Allowlist of what this site really serves (src/app, next.config redirects, proxy.ts, public/) -----

// Pages, one level deep at most: /blog/<slug>, /proyectos/<id>, /admin/visitas, /servicios/<old-slug>...
const PAGE_ROOTS = new Set([
  // Spanish
  "blog", "sobre-mi", "proyectos", "contacto", "privacidad", "ingresar", "referidos", "servicios", "recetas", "contratar", "tastes",
  "admin",
  // Old URLs that 301 (next.config.ts redirects, proxy.ts)
  "about", "gustos", "projects", "contact", "privacy", "login", "casos", "rothko", "auth",
]);

const EN_PAGE_ROOTS = new Set([
  "blog", "about", "projects", "contact", "privacy", "sign-in", "referrals", "services", "recipes", "hire",
  // Old URLs that 301
  "tastes", "gustos", "login", "case-studies",
]);

// Real API routes. Anything else under /api/ (/api/keys, /api/credentials...) is a probe.
const API_EXACT = new Set([
  "/api/admin/privileged",
  "/api/admin/referrals",
  "/api/blog",
  "/api/blog/public",
  "/api/contact",
  "/api/copy",
  "/api/faq",
  "/api/hire-contact",
  "/api/media",
  "/api/newsletter/status",
  "/api/projects",
  "/api/projects/public",
  "/api/publications",
  "/api/referrals",
  "/api/referrals/check",
  "/api/sections",
  "/api/settings",
  "/api/mcp/media",
  "/api/mcp/posts",
]);
const API_DYNAMIC = [
  /^\/api\/admin\/referrals\/[^/]+$/,
  /^\/api\/admin\/referrals\/leads\/[^/]+$/,
  /^\/api\/blog\/public\/[^/]+$/,
  /^\/api\/mcp\/posts\/[^/]+$/,
  /^\/api\/mcp\/posts\/[^/]+\/publish$/,
];

const ROOT_FILES = new Set([
  "/robots.txt", "/sitemap.xml", "/llms.txt", "/llms-full.txt",
  "/manifest.v5.webmanifest", "/manifest.json", "/favicon.ico", "/BUILD_ID",
  "/88122ce8cd37db3af6eeafb0da97d33f.txt", // IndexNow key
  "/og.png", "/og-agents-en.jpg", "/og-agents-es.jpg", "/og-automation-en.jpg", "/og-automation-es.jpg",
  "/og-services-en.jpg", "/og-services-es.jpg",
  "/avatar.jpg", "/avatar.svg", "/avatar-hero.jpg", "/avatar-hero.160.webp", "/avatar-portrait.webp",
  "/file.svg", "/globe.svg", "/next.svg", "/vercel.svg", "/window.svg",
  "/__not-found",
]);

// Asset folders (public/ and the build output). Existing files are served by the assets
// layer before the Worker runs; only missing ones get here, and a tiny 404 is right for them.
const ASSET_PREFIXES = ["/media/", "/icons/", "/projects/", "/demos/", "/audio/", "/orgs/", "/talks/", "/.well-known/", "/cdn-cgi/"];

function isKnownPath(pathname: string): boolean {
  // Trailing slash: Next answers 308 to the slashless URL, so judge the slashless form.
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
  if (p === "/" || p === "/en" || ROOT_FILES.has(p)) return true;
  if (ASSET_PREFIXES.some((prefix) => p.startsWith(prefix))) return true;
  // Next's image optimizer endpoint (answers 400 here, images are unoptimized).
  if (p === "/_next/image") return true;

  if (p === "/api" || p.startsWith("/api/")) {
    if (API_EXACT.has(p)) return true;
    if (p === "/api/auth" || p.startsWith("/api/auth/")) return true;
    return API_DYNAMIC.some((re) => re.test(p));
  }

  const parts = p.split("/").filter(Boolean);
  if (parts.some((s) => s === "")) return false;
  if (parts[0] === "en") {
    if (parts.length === 2) return EN_PAGE_ROOTS.has(parts[1]);
    return parts.length === 3 && EN_PAGE_ROOTS.has(parts[1]);
  }
  if (parts.length === 1) return PAGE_ROOTS.has(parts[0]);
  if (parts.length === 2) return PAGE_ROOTS.has(parts[0]);
  // /rothko/<anything> 301s to /blog.
  return parts[0] === "rothko";
}

export function isJunkPath(rawPathname: string): boolean {
  const decoded = decodePath(rawPathname);
  if (decoded === null) return true;
  // Backslashes, NULs, "//" and route-pattern characters (*, [, ]) never appear in a real URL of this site.
  if (/[\\\u0000*[\]]/.test(decoded) || decoded.includes("//")) return true;
  if (isProbeShape(rawPathname) || isProbeShape(decoded)) return true;
  return !isKnownPath(decoded);
}
