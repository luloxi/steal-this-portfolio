"use client";

import { useRef, useState, type FormEvent } from "react";
import { CopyText } from "@/components/copy-text";
import { markNewsletterDone } from "@/lib/newsletter-prompt";
import { useLocale } from "@/i18n/locale-provider";
import { CAL_URL } from "@/components/cal-embed";

/** Malito list for this site. The endpoint allows CORS only for lulox.com.ar and asks the subscriber to confirm by email. */
const ENDPOINT = "https://malito.lulox.com.ar/b/s/portfolio";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "ok" | "error"; text: string };

/** One field and one button. The result stays in view above the mobile keyboard. */
export function NewsletterForm({ compact, onSubscribed }: { compact?: boolean; onSubscribed?: () => void } = {}) {
  const { locale, landing, t } = useLocale();
  const n = landing.home.newsletter;
  const [state, setState] = useState<State>({ kind: "idle" });
  const status = useRef<HTMLParagraphElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const honey = useRef<HTMLInputElement>(null);

  const reveal = () => requestAnimationFrame(() => status.current?.scrollIntoView({ block: "center", behavior: "smooth" }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const email = input.current?.value.trim() ?? "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState({ kind: "error", text: n.invalid });
      reveal();
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, lang: locale, website: honey.current?.value ?? "" }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (data?.ok) {
        markNewsletterDone();
        setState({ kind: "ok", text: n.ok });
        if (input.current) input.current.value = "";
        input.current?.blur();
        onSubscribed?.();
      } else if (data?.error === "invalid") setState({ kind: "error", text: n.invalid });
      else if (data?.error === "rate_limited") setState({ kind: "error", text: n.limit });
      else setState({ kind: "error", text: n.error });
    } catch {
      setState({ kind: "error", text: n.error });
    }
    reveal();
  }

  return (
    <form className={`nl-form${compact ? " is-compact" : ""}`} onSubmit={submit} noValidate data-testid="newsletter-form">
      {compact ? null : <CopyText as="p" className="nl-title" copyKey="landing.home.newsletter.title" value={n.title} />}
      <div className="nl-row">
        <input
          ref={input}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          placeholder={n.placeholder}
          aria-label={n.placeholder}
          className="nl-input"
          onFocus={() => setTimeout(() => input.current?.scrollIntoView({ block: "center", behavior: "smooth" }), 300)}
        />
        <button type="submit" className="nl-btn" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? n.sending : n.button}
        </button>
      </div>
      <div className="nl-hp" aria-hidden="true">
        <input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p ref={status} className={`nl-status${state.kind === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
        {state.kind === "ok" || state.kind === "error" ? state.text : ""}
      </p>
      <a className="nl-call" href={CAL_URL} target="_blank" rel="noopener noreferrer" data-testid="newsletter-call">{t.contact.callCta}</a>
    </form>
  );
}
