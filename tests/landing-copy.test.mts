import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVICE_IDS, homeCopy, withExtraFaq } from "../src/content/home-copy.ts";
import { flattenCopy } from "../src/i18n/copy-overrides.ts";

test("landing copy has the same shape in both languages", () => {
  const es = homeCopy.es;
  const en = homeCopy.en;
  assert.equal(es.faq.items.length, 7);
  assert.equal(es.faq.extra.length, 4);
  assert.equal(es.services.items.length, SERVICE_IDS.length);
  assert.equal(es.hero.notebook.rows.length, 3);
  assert.deepEqual(Object.keys(flattenCopy(es)).sort(), Object.keys(flattenCopy(en)).sort());
  assert.deepEqual(es.hero.notebook.rows.map((r) => r.state), en.hero.notebook.rows.map((r) => r.state));
});

test("landing and services copy: researcher first, four services in order, no stack names, never cheap", async () => {
  const { servicesCopy, SERVICE_SECTION_IDS } = await import("../src/content/services-copy.ts");
  assert.deepEqual([...SERVICE_SECTION_IDS], ["asesoria-ia", "blockchain-tokenizacion", "agentes", "automatizacion"]);
  // 2026-12-24: the hero starts from the goal, not from the tool or from who Luciano is.
  assert.match(homeCopy.es.hero.title, /^Automatizar no es saber programar/);
  assert.match(homeCopy.en.hero.title, /^Automation isn't about knowing how to code/);
  for (const loc of ["es", "en"] as const) {
    assert.equal(homeCopy[loc].method.steps.length, 3);
    assert.ok(homeCopy[loc].projects.title && homeCopy[loc].projects.more);
  }
  assert.deepEqual(homeCopy.es.method.steps.map((x) => x.title), ["Objetivo", "Proceso", "Feedback real"]);
  assert.deepEqual(homeCopy.en.method.steps.map((x) => x.title), ["Goal", "Process", "Real feedback"]);
  assert.match(homeCopy.es.end.body, /proceso repetitivo te saca tiempo todas las semanas/);
  const landingText = [flattenCopy(homeCopy.es), flattenCopy(homeCopy.en)].flatMap((m) => Object.values(m)).join(" ");
  assert.doesNotMatch(landingText, /Lauren|Tan.*;|Grok Bot/i);
  assert.doesNotMatch(landingText, /;/);
  for (const loc of ["es", "en"] as const) {
    assert.equal(servicesCopy[loc].services.items.length, 4);
    assert.equal(servicesCopy[loc].offers.length, 4);
    // Agents are never the lead: AI advisory comes first, in the landing tiles and on /servicios.
    assert.match(servicesCopy[loc].services.items[0].title, /IA|AI/);
    assert.match(servicesCopy[loc].services.items[2].title, /Agentes|Agents/);
    assert.match(homeCopy[loc].services.items[0].title, /IA|AI/);
    for (const it of servicesCopy[loc].services.items) assert.ok(it.points.length === 3 && it.hireMessage && it.cta);
    const text = [flattenCopy(homeCopy[loc]), flattenCopy(servicesCopy[loc])].flatMap((m) => Object.values(m)).join(" ");
    assert.doesNotMatch(text, /freelanc|independientes|n8n|Next\.js|Cloudflare|Grok|Hermes|Ethereum|Solidity|Cardano/i);
    assert.doesNotMatch(text, /barat|económic|economic|cheap|low[- ]cost|affordable|\u2014/i);
    assert.doesNotMatch(text, /\b(armo|construí|me dedico)\b/i);
  }
  for (const m of [flattenCopy(homeCopy.en), flattenCopy(servicesCopy.en)]) assert.doesNotMatch(Object.values(m).join(" "), /\bIA\b/);
});

test("saved FAQ keeps its order and gets the new questions it lacks, once", () => {
  const extra = homeCopy.es.faq.extra;
  const saved = [{ q: "Uno", a: "1" }, { ...extra[3] }];
  const out = withExtraFaq(saved, extra);
  assert.deepEqual(out.map((x) => x.q), [extra[0].q, extra[1].q, extra[2].q, "Uno", extra[3].q]);
});

test("recipes: both languages, only Grok, Grok Bot and Hermes", async () => {
  const { RECIPES, recipesCopy, recipesToText } = await import("../src/content/recipes.ts");
  assert.equal(RECIPES.length, 4);
  for (const r of RECIPES) {
    for (const loc of ["es", "en"] as const) {
      const x = r.copy[loc];
      assert.ok(x.title && x.result && x.needs && x.prompt);
      assert.ok(x.steps.length >= 1 && x.steps.length <= 3);
      const text = [x.title, x.result, x.needs, x.prompt, ...x.steps].join(" ");
      assert.doesNotMatch(text, /zapier|n8n|make\.com|fireflies|otter|feedly|chatgpt|\u2014/i);
    }
    assert.doesNotMatch(Object.values(r.copy.en).flat().join(" "), /\bIA\b/);
  }
  assert.doesNotMatch(Object.values(recipesCopy.en).join(" "), /\bIA\b/);
  // Prompts drive themselves: no blanks to fill by hand; they ask, check the tool and point to contact.
  for (const r of RECIPES) {
    for (const loc of ["es", "en"] as const) {
      const pr = r.copy[loc].prompt;
      assert.doesNotMatch(pr, /\[[^\]]*\]/, `${r.slug} ${loc} has a [blank]`);
      assert.match(pr, /Grok, Grok Bot (o|or) Hermes/);
      assert.match(pr, /MCP/);
      assert.match(pr, loc === "es" ? /lulox\.com\.ar\/contacto/ : /lulox\.com\.ar\/en\/contact/);
      assert.match(pr, loc === "es" ? /preguntas/ : /questions/);
    }
  }
  assert.match(recipesToText(), /https:\/\/lulox\.com\.ar\/en\/recipes/);
});

test("inbox case: client before/after, high counts, labels in both languages", async () => {
  const { servicesCopy } = await import("../src/content/services-copy.ts");
  const { INBOX_CASE_COUNTS, formatInboxCount } = await import("../src/components/inbox-case.tsx");
  assert.equal(INBOX_CASE_COUNTS.before.inbox, 18593);
  assert.equal(INBOX_CASE_COUNTS.before.spam, 23091);
  assert.equal(INBOX_CASE_COUNTS.after.inbox, 23);
  assert.equal(INBOX_CASE_COUNTS.after.spam, 24);
  assert.equal(formatInboxCount(18593, "es"), "18.593");
  assert.equal(formatInboxCount(23091, "es"), "23.091");
  assert.equal(formatInboxCount(18593, "en"), "18,593");
  assert.equal(formatInboxCount(23091, "en"), "23,091");
  const es = servicesCopy.es.inboxCase;
  const en = servicesCopy.en.inboxCase;
  assert.deepEqual(Object.keys(es), Object.keys(en));
  assert.deepEqual(Object.keys(flattenCopy(es)).sort(), Object.keys(flattenCopy(en)).sort());
  assert.deepEqual(Object.keys(es.labels), Object.keys(en.labels));
  assert.equal(es.lead, "Tu bandeja se ordena sola en las categorías que recibís.");
  assert.equal(es.kicker, "Un caso de un cliente");
  assert.equal(es.labels.paperwork, "Trámites");
  assert.equal(es.inbox, "Recibidos");
  assert.equal(es.spam, "Spam");
  assert.equal(es.labelsTitle, "Etiquetas");
  assert.equal(en.inbox, "Inbox");
  assert.equal(en.sent, "Sent");
  assert.equal(en.drafts, "Drafts");
  assert.equal(en.spam, "Spam");
  assert.equal(en.trash, "Trash");
  assert.equal(en.more, "More");
  assert.equal(en.labelsTitle, "Labels");
  assert.equal(en.labels.jobs, "Job applications");
  assert.equal(en.labels.action, "Action needed");
  assert.equal(en.labels.news, "News");
  assert.equal(en.labels.courses, "Courses");
  assert.equal(en.labels.events, "Events");
  assert.equal(en.labels.projects, "Projects");
  assert.equal(en.labels.memories, "Memories");
  assert.equal(en.labels.paperwork, "Paperwork");
  assert.equal(en.labels.money, "Money");
  assert.equal(en.labels.health, "Health");
  assert.equal(en.labels.travel, "Travel");
  const all = [es, en].flatMap((c) => [c.kicker, c.lead, c.before, c.after, ...Object.values(c.labels)]).join(" ");
  assert.doesNotMatch(all, /Luciano|Lulox|\u2014/i);
});

test("newsletter form copy: same keys in both languages, short, no em dashes or semicolons", () => {
  const es = homeCopy.es.newsletter;
  const en = homeCopy.en.newsletter;
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
  for (const [key, text] of [...Object.entries(es), ...Object.entries(en)]) {
    assert.ok(text.length > 0 && text.length < (key === "description" ? 140 : 90), text);
    assert.doesNotMatch(text, /[\u2014;]/);
  }
});
