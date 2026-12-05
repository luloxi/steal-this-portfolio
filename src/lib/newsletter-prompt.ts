export const NEWSLETTER_STORAGE_KEY = "lulox-nl";
export const NEWSLETTER_DELAY_MS = 5000;
export const NEWSLETTER_WINDOW_MS = 24 * 60 * 60 * 1000;
export const MALITO_LISTED = "https://malito.lulox.com.ar/b/listed";
export const MALITO_LIST = "portfolio";

export type NewsletterMemory = { hide?: boolean; seen?: number };

export function readMemory(raw: string | null): NewsletterMemory {
  try {
    const value = raw ? JSON.parse(raw) : {};
    if (!value || typeof value !== "object") return {};
    const out: NewsletterMemory = {};
    if (value.hide === true) out.hide = true;
    if (typeof value.seen === "number") out.seen = value.seen;
    return out;
  } catch {
    return {};
  }
}

export function shouldOffer(opts: { now: number; hide?: boolean; seen?: number; listed?: boolean; blocked?: boolean }): boolean {
  if (opts.hide || opts.listed || opts.blocked) return false;
  if (opts.seen != null && opts.now - opts.seen < NEWSLETTER_WINDOW_MS) return false;
  return true;
}

/** Login, hire or the contact page: the visitor is already in a form. */
export function pathBlocksPrompt(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, "") || "/";
  return p === "/ingresar" || p === "/en/sign-in" || p === "/contratar" || p === "/en/hire" || p === "/contacto" || p === "/en/contact";
}

export function fieldInProgress(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function loadMemory(): NewsletterMemory {
  try {
    return readMemory(localStorage.getItem(NEWSLETTER_STORAGE_KEY));
  } catch {
    return {};
  }
}

export function saveMemory(patch: NewsletterMemory) {
  try {
    localStorage.setItem(NEWSLETTER_STORAGE_KEY, JSON.stringify({ ...loadMemory(), ...patch }));
  } catch {
    /* private mode */
  }
}

export function markNewsletterDone() {
  saveMemory({ hide: true });
}

export async function askOwnListed(secret: string, email: string, fetchFn: typeof fetch = fetch): Promise<boolean> {
  const res = await fetchFn(MALITO_LISTED, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${secret}` },
    body: JSON.stringify({ email, list: MALITO_LIST }),
  });
  if (!res.ok) return false;
  const data = (await res.json().catch(() => null)) as { listed?: boolean } | null;
  return data?.listed === true;
}
