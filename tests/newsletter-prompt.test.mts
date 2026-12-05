import { test } from "node:test";
import assert from "node:assert/strict";
import {
  NEWSLETTER_WINDOW_MS,
  askOwnListed,
  pathBlocksPrompt,
  readMemory,
  shouldOffer,
} from "../src/lib/newsletter-prompt.ts";

test("shouldOffer: hide, listed, blocked or seen in the last 24h keep the modal away", () => {
  const now = 1_000_000_000_000;
  assert.equal(shouldOffer({ now }), true);
  assert.equal(shouldOffer({ now, hide: true }), false);
  assert.equal(shouldOffer({ now, listed: true }), false);
  assert.equal(shouldOffer({ now, blocked: true }), false);
  assert.equal(shouldOffer({ now, seen: now - 1000 }), false);
  assert.equal(shouldOffer({ now, seen: now - NEWSLETTER_WINDOW_MS + 1 }), false);
  assert.equal(shouldOffer({ now, seen: now - NEWSLETTER_WINDOW_MS }), true);
  assert.equal(shouldOffer({ now, seen: now - NEWSLETTER_WINDOW_MS - 1 }), true);
});

test("readMemory ignores broken values", () => {
  assert.deepEqual(readMemory(null), {});
  assert.deepEqual(readMemory("nope"), {});
  assert.deepEqual(readMemory(JSON.stringify({ hide: true, seen: 12 })), { hide: true, seen: 12 });
  assert.deepEqual(readMemory(JSON.stringify({ hide: "yes", seen: "x" })), {});
});

test("pathBlocksPrompt covers login and form pages in both languages", () => {
  for (const p of ["/ingresar", "/ingresar/", "/en/sign-in", "/contratar", "/en/hire", "/contacto", "/en/contact"]) {
    assert.equal(pathBlocksPrompt(p), true, p);
  }
  assert.equal(pathBlocksPrompt("/"), false);
  assert.equal(pathBlocksPrompt("/en"), false);
  assert.equal(pathBlocksPrompt("/servicios"), false);
});

test("askOwnListed posts the session email with the secret and only returns true on listed", async () => {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetchFn: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), init: init ?? {} });
    return new Response(JSON.stringify({ listed: true }), { status: 200 });
  };
  assert.equal(await askOwnListed("shh", "Alguien@Example.com", fetchFn), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0]!.url, "https://malito.lulox.com.ar/b/listed");
  const headers = new Headers(calls[0]!.init.headers);
  assert.equal(headers.get("authorization"), "Bearer shh");
  assert.deepEqual(JSON.parse(String(calls[0]!.init.body)), { email: "Alguien@Example.com", list: "portfolio" });
  const no: typeof fetch = async () => new Response(JSON.stringify({ listed: false }), { status: 200 });
  assert.equal(await askOwnListed("shh", "a@example.com", no), false);
  const unauthorized: typeof fetch = async () => new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 });
  assert.equal(await askOwnListed("bad", "a@example.com", unauthorized), false);
});
