import { joinSections, splitSections } from "@/lib/md-sections";
import { parseLayout, recordsAfterStory, serializeLayout, type LayoutItem } from "@/lib/page-layout";
import { TALKS } from "@/content/talks";

/** Internal marker: saved About content now follows the displayed top-to-bottom order. */
export const ABOUT_ORDER_KEY = "about.orderVersion";
export const CENAME_URL = "https://cename.com.ar";

const clean = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function trimEndLines(ls: string[]): { core: string[]; trail: string[] } {
  let k = ls.length;
  while (k > 0 && ls[k - 1].trim() === "") k--;
  return { core: ls.slice(0, k), trail: ls.slice(k) };
}

/** Convert legacy chronological content into the order visitors already see, and add CENAME once. */
export function convertLegacyAbout(body: string, layoutRaw: string, jobs: number): { body: string; layout: string } {
  const split = splitSections(body.replace(/\r\n?/g, "\n"));
  const n = split.sections.length;
  const items = parseLayout(layoutRaw, n, jobs, 1, TALKS.length > 0 ? 1 : 0, TALKS.length);
  const cename = TALKS.findIndex((t) => t.url === CENAME_URL);
  const existing = items.filter((it) => !(it.kind === "talk" && it.index === cename));
  if (n === 0) return { body, layout: serializeLayout(items) };

  const records = recordsAfterStory(existing);
  const out: LayoutItem[] = [];
  for (let i = n - 1; i >= 0; i--) {
    out.push({ kind: "story", index: n - 1 - i });
    out.push(...(records.get(i) ?? []));
  }
  out.push(...(records.get(-1) ?? []));

  const lastTrail = trimEndLines(split.sections[n - 1].lines).trail;
  const reversed = split.sections.slice().reverse().map((s) => ({ ...s, lines: trimEndLines(s.lines).core }));
  reversed.forEach((s, i) => {
    s.lines = i === n - 1 ? [...s.lines, ...lastTrail] : [...s.lines, ""];
  });

  if (cename >= 0) {
    let target = reversed.findIndex((s) => {
      const title = clean(s.title.replace(/[*_`]/g, ""));
      return title === "agentes e investigacion" || title === "agentes de investigacion" || title === "agents and research" || title === "research agents";
    });
    if (target < 0) target = 0;
    const at = out.findIndex((it) => it.kind === "story" && it.index === target);
    out.splice(at < 0 ? 0 : at, 0, { kind: "talk", index: cename });
  }
  return { body: n > 1 ? joinSections({ intro: split.intro, sections: reversed }) : body, layout: serializeLayout(out) };
}
