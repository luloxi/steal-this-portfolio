"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CopyText } from "@/components/copy-text";
import { markNewsletterDone } from "@/lib/newsletter-prompt";
import { useLocale } from "@/i18n/locale-provider";
import { CAL_URL } from "@/components/cal-embed";

/** Malito list for this site. The endpoint allows CORS only for lulox.com.ar and asks the subscriber to confirm by email. */
const ENDPOINT = "https://malito.lulox.com.ar/b/s/portfolio";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "ok" | "error"; text: string };

/** One field and one button. The result stays in view above the mobile keyboard. */
export function NewsletterForm({ compact, onSubscribed, onDismiss, titleId, footer }: { footer?: boolean; compact?: boolean; onSubscribed?: () => void; onDismiss?: () => void; titleId?: string } = {}) {
  const { locale, landing } = useLocale();
  const n = landing.home.newsletter;
  const [state, setState] = useState<State>({ kind: "idle" });
  const status = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const honey = useRef<HTMLInputElement>(null);
  const emailId = useId();

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const keepVisible = () => {
      if (document.activeElement === input.current) input.current?.scrollIntoView({ block: "center", behavior: "auto" });
    };
    viewport.addEventListener("resize", keepVisible);
    return () => viewport.removeEventListener("resize", keepVisible);
  }, []);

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
      {footer ? null : (
      <>
      <div className="nl-heading">
        <svg className="nl-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        </svg>
        <div id={titleId} className="nl-title"><CopyText copyKey="landing.home.newsletter.title" value={n.title} /></div>
      </div>
      <CopyText as="p" className="nl-description" copyKey="landing.home.newsletter.description" value={n.description} />
      </>
      )}
      <div className="nl-field">
        <label className={footer ? "nl-label sr-only" : "nl-label"} htmlFor={emailId}>{n.label}</label>
        <input
          ref={input}
          id={emailId}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          placeholder={footer ? n.label : n.placeholder}
          className="nl-input"
          aria-invalid={state.kind === "error" && state.text === n.invalid ? true : undefined}
          aria-describedby={state.kind === "ok" || state.kind === "error" ? `${emailId}-status` : undefined}
          onFocus={() => setTimeout(() => input.current?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 300)}
        />
      </div>
      <div className="nl-hp" aria-hidden="true">
        <input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="nl-actions">
        {onDismiss ? (
          <button type="button" className="nl-decline" onClick={onDismiss} data-testid="newsletter-modal-close">{n.decline}</button>
        ) : null}
        <button type="submit" className="nl-btn" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? n.sending : n.button}
        </button>
      </div>
      <div ref={status} id={`${emailId}-status`} className="nl-feedback">
        {state.kind === "error" ? <p className="nl-status is-error" role="alert">{state.text}</p> : null}
        <p className="nl-status" role="status" aria-live="polite">{state.kind === "ok" ? state.text : ""}</p>
      </div>
    </form>
  );
}

export function NewsletterCall() {
  const { t } = useLocale();
  return <a className="nl-call" href={CAL_URL} target="_blank" rel="noopener noreferrer" data-testid="newsletter-call">{t.contact.callCta}</a>;
}
