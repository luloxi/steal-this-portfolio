import { cache } from "react";
import { messages } from "@/i18n/messages";
import { landingCopy } from "@/i18n/landing";
import { flattenCopy, type CopyOverrides } from "@/i18n/copy-overrides";
import type { Locale } from "@/i18n/types";
import { getDb, nowIso, requireDb } from "@/lib/db";
import { applyCopy, isGrowableListKey, type CopyMap } from "@/i18n/copy-overrides";
import { ABOUT_ORDER_KEY, convertLegacyAbout } from "@/lib/about-order";

type CopyRow = { key: string; locale: string; value: string };

/** Current About content: legacy rows are converted in memory until the first save. */
function currentAbout(rows: CopyRow[], locale: Locale): { body: string; layout: string } | null {
  const map: CopyMap = {};
  for (const r of rows) {
    if (r.locale === locale && isKnownCopyKey(r.key, r.locale)) map[r.key] = r.value;
  }
  if (rows.some((r) => r.locale === locale && r.key === ABOUT_ORDER_KEY)) return null;
  if (map["about.body"] === undefined && map["about.layout"] === undefined) return null;
  const about = applyCopy(messages[locale], map).about;
  return convertLegacyAbout(about.body, about.layout, about.timeline.length);
}

/** Editable keys: the messages tree plus the landing texts under "landing.". */
const known: Record<Locale, Record<string, string>> = {
  es: flattenCopy({ ...messages.es, landing: landingCopy("es") }),
  en: flattenCopy({ ...messages.en, landing: landingCopy("en") }),
};

/**
 * Per isolate. React cache() only dedupes within one request. Kept on
 * globalThis: the API route and the pages can be separate module instances
 * in one isolate, and a save must clear the cache the pages read.
 */
const COPY_TTL_MS = 60_000;
type CopyCacheState = { value: CopyOverrides; at: number } | null;
const store = globalThis as typeof globalThis & { __luloxCopy?: { cache: CopyCacheState; epoch: number } };
const shared = (store.__luloxCopy ??= { cache: null, epoch: 0 });

export function isKnownCopyKey(key: string, locale: string): locale is Locale {
  if (locale !== "es" && locale !== "en") return false;
  if (key in known[locale]) return true;
  return isGrowableListKey(key, known[locale]);
}

/**
 * D1 site_copy rows that differ from the code defaults (code is the fallback).
 * fresh: skip the isolate cache (the owner always reads what is in D1, so an
 * edit or a reorder never starts from text that is up to a minute old).
 */
export const getCopyOverrides = cache(async (fresh = false): Promise<CopyOverrides> => {
  const hit = shared.cache;
  if (!fresh && hit && Date.now() - hit.at < COPY_TTL_MS) return hit.value;

  const epoch = shared.epoch;
  const out: CopyOverrides = {};
  try {
    const db = await getDb();
    if (!db) return out;
    const { results } = await db
      .prepare("SELECT key, locale, value FROM site_copy")
      .all<{ key: string; locale: string; value: string }>();
    for (const r of results) {
      if (!isKnownCopyKey(r.key, r.locale)) continue;
      if (known[r.locale][r.key] === r.value) continue;
      (out[r.locale] ??= {})[r.key] = r.value;
    }
    for (const locale of ["es", "en"] as const) {
      const about = currentAbout(results, locale);
      if (about) {
        out[locale] = { ...out[locale], "about.body": about.body, "about.layout": about.layout };
      }
    }
    if (epoch === shared.epoch) shared.cache = { value: out, at: Date.now() };
  } catch (err) {
    console.error("[copy] overrides fallback to code:", err);
  }
  return out;
});

export async function setCopy(key: string, locale: Locale, value: string) {
  const db = await requireDb();
  if (key === "about.body" || key === "about.layout") {
    const { results } = await db
      .prepare("SELECT key, locale, value FROM site_copy WHERE locale = ?")
      .bind(locale)
      .all<CopyRow>();
    const legacy = currentAbout(results, locale);
    const marked = results.some((r) => r.key === ABOUT_ORDER_KEY);
    if (legacy || !marked) {
      const body = key === "about.body" ? value : legacy?.body ?? messages[locale].about.body;
      const layout = key === "about.layout" ? value : legacy?.layout ?? messages[locale].about.layout;
      const sql =
        "INSERT INTO site_copy (key, locale, value, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (key, locale) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at";
      const now = nowIso();
      await db.batch([
        db.prepare(sql).bind("about.body", locale, body, now),
        db.prepare(sql).bind("about.layout", locale, layout, now),
        db.prepare(sql).bind(ABOUT_ORDER_KEY, locale, "2", now),
      ]);
      shared.epoch += 1;
      shared.cache = null;
      return;
    }
  }
  await db
    .prepare(
      `INSERT INTO site_copy (key, locale, value, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT (key, locale) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    )
    .bind(key, locale, value, nowIso())
    .run();
  shared.epoch += 1;
  shared.cache = null;
}
