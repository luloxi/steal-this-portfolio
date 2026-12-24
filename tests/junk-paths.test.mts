import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { isJunkPath, decodePath } from "../src/lib/junk-paths.ts";
import { esToEnPath } from "../src/lib/routes.ts";

test("scanner probes are junk", () => {
  for (const p of [
    "/%2F.github%2Ffunding.yml",
    "/%252f.backup%252fphpinfo.php",
    "/%252fapp%252famplify%252eyaml",
    "/aws_credentials.ini",
    "/urlmem-app/.env",
    "/api/node/config.js",
    "/stripe-credentials.json",
    "/api/config/constants.js",
    "/.git/config",
    "/wp-login.php",
    "/backup.sql",
  ]) {
    assert.equal(isJunkPath(p), true, p);
  }
});

test("real pages, assets and API routes pass", () => {
  for (const p of [
    "/",
    "/en",
    "/blog",
    "/blog/por-que-deje-hermes-agent",
    "/blog/art%C3%ADculo-con-tilde",
    "/proyectos/djtube",
    "/en/hire",
    "/api/auth/get-session",
    "/api/projects/public",
    "/api/mcp/posts",
    "/api/mcp/media",
    "/api/mcp/posts/hola/publish",
    "/icons/favicon.v5.ico",
    "/icons/icon-512.v5.png",
    "/icons/apple-touch-icon-180.v5.png",
    "/manifest.v5.webmanifest",
    "/projects/lulox.v5.png",
    "/projects/serpix.v8.png",
    "/projects/garpen.v8.png",
    "/projects/mailtox.v5.png",
    "/projects/malito.v5.png",
    "/projects/tarask.v1.png",
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/llms-full.txt",
    "/.well-known/security.txt",
    "/_next/static/chunks/main-app.js",
    "/media/uploads/photo.webp",
    "/projects/djtube.svg",
  ]) {
    // /_next/*: existing build files are served by the assets layer before the Worker runs.
    if (p.startsWith("/_next/static/")) continue;
    assert.equal(isJunkPath(p), false, p);
  }
});

test("encoded dots and malformed encodings are junk", () => {
  for (const p of [
    "/%2eenv",
    "/%2Eenv",
    "/%252eenv",
    "/beta/%2eenv",
    "/a%2ephp",
    "/config/env%2ephp",
    "/config/environment%2ejson",
    "/%2egit/config",
    "/%2e%2e/etc/passwd",
    "/%2e%2e%2fetc/passwd",
    "/%E0%A4%A",
    "/%zz",
    "/blog/%",
    "/..%2f..%2fetc/passwd",
  ]) {
    assert.equal(isJunkPath(p), true, p);
  }
  assert.equal(decodePath("/%252eenv"), "/.env");
  assert.equal(decodePath("/%E0%A4%A"), null);
});

test("extension-less probe paths are junk", () => {
  for (const p of [
    "/wp-json/wp/v2/users",
    "/wp-json/wp/v2/pages",
    "/metrics",
    "/api/keys",
    "/api/credentials",
    "/api/v1/credentials",
    "/server-status",
    "/actuator",
    "/graphql",
    "/admin-api",
    "/rest/users",
    "/signup",
    "/register",
    "/vendor",
    "/feed.xml",
    "/_next/static/chunks/webpack-[hash].js",
    "/en/*",
    "/[slug]",
  ]) {
    assert.equal(isJunkPath(p), true, p);
  }
});

test("every route file under src/app passes", () => {
  const root = join(import.meta.dirname, "..", "src", "app");
  const routes: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (/^(page|route)\.tsx?$/.test(name)) routes.push(p.slice(root.length).replace(/\/(page|route)\.tsx?$/, "") || "/");
      else if (name === "robots.ts") routes.push("/robots.txt");
      else if (name === "sitemap.ts") routes.push("/sitemap.xml");
    }
  };
  walk(root);
  assert.ok(routes.length > 30, "route inventory looks too small");
  for (const route of routes) {
    const concrete = route.replace(/\[\.\.\.[^\]]+\]/g, "a/b").replace(/\[[^\]]+\]/g, "x");
    assert.equal(isJunkPath(concrete), false, route);
    if (concrete !== "/") assert.equal(isJunkPath(concrete + "/"), false, route + "/");
    if (!concrete.startsWith("/api/") && !concrete.startsWith("/media/") && !concrete.startsWith("/admin")) {
      const en = esToEnPath(concrete);
      if (en) assert.equal(isJunkPath(en), false, en);
    }
  }
});

test("English pages, old redirects, admin and static files pass", () => {
  const nextConfig = readFileSync(join(import.meta.dirname, "..", "next.config.ts"), "utf8");
  const redirectSources = [...nextConfig.matchAll(/r\("([^"]+)"/g)].map((m) =>
    m[1].replace(/:id\([^)]*\)/, "djtube").replace(/:slug/, "x"),
  );
  assert.ok(redirectSources.length >= 20, "redirect inventory looks too small");
  for (const p of [
    ...redirectSources,
    "/en", "/en/about", "/en/projects", "/en/projects/cename", "/en/blog", "/en/blog/who-sets-the-rules-for-agentic-commerce",
    "/en/contact", "/en/privacy", "/en/sign-in", "/en/services", "/en/services/ai-agents", "/en/recipes", "/en/referrals",
    "/en/blog/nuevo", "/blog/nuevo", "/servicios/grok-bot",
    "/admin", "/admin/visitas", "/admin/referidos", "/rothko", "/contratar", "/en/hire",
    "/sobre-mi/", "/en/about/",
    "/api/auth/callback/google", "/api/auth/sign-in/social", "/api/auth/get-session", "/api/contact",
    "/api/admin/referrals/abc", "/api/admin/referrals/leads/abc", "/api/blog/public/hola", "/api/mcp/posts/hola",
    "/media/blog/2026/foto.webp",
    "/BUILD_ID", "/88122ce8cd37db3af6eeafb0da97d33f.txt", "/og.png", "/avatar-portrait.webp",
    "/demos/cename.mp4", "/audio/carlitox-jojojo.mp3", "/orgs/fedun.png", "/talks/sami-logo.webp",
    "/icons/favicon.v5.ico", "/projects/cename.v1.png",
  ]) {
    assert.equal(isJunkPath(p), false, p);
  }
});

test("every file in public/ passes", () => {
  const root = join(import.meta.dirname, "..", "public");
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else files.push(p.slice(root.length));
    }
  };
  walk(root);
  assert.ok(files.length > 50);
  // _headers is Workers Assets configuration, never served as a page.
  for (const f of files.filter((f) => f !== "/_headers")) assert.equal(isJunkPath(f), false, f);
});
