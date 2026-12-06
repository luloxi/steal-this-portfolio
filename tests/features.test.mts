import { test } from "node:test";
import assert from "node:assert/strict";
import { REFERRALS_ENABLED, isReferralsPagePath } from "../src/lib/features.ts";
import { llmsTxt } from "../src/content/llms.ts";

test("isReferralsPagePath covers the public and admin pages, with or without a trailing slash", () => {
  for (const p of ["/referidos", "/referidos/", "/en/referrals", "/en/referrals/", "/admin/referidos", "/admin/referidos/?x=1"]) {
    assert.equal(isReferralsPagePath(p), true, p);
  }
  for (const p of ["/contacto", "/contacto?ref=ana", "/en/contact", "/admin/visitas", "/", "/referidos-no"]) {
    assert.equal(isReferralsPagePath(p), false, p);
  }
});

test("llms.txt hides the referrals link while the program is off", () => {
  const body = llmsTxt();
  if (REFERRALS_ENABLED) {
    assert.match(body, /\/referidos/);
  } else {
    assert.doesNotMatch(body, /referidos|Referrals/i);
    assert.match(body, /\[Blog\]\(https:\/\/lulox\.com\.ar\/blog\)/);
  }
});
