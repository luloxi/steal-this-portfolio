/**
 * Feature flags that hide a whole program without deleting its code or data.
 * Flip the constant and redeploy to bring it back. See the README "Referidos" section.
 */

/** Referrals program: pages, nav, admin, APIs and the ?ref= cookie. Default off. */
export const REFERRALS_ENABLED = false;

function pathOnly(pathname: string): string {
  const clean = (pathname.split(/[?#]/)[0] ?? "") || "/";
  return clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean;
}

/** Public or admin page of the referrals program (Spanish URL or /en). */
export function isReferralsPagePath(pathname: string): boolean {
  const p = pathOnly(pathname);
  return p === "/referidos" || p === "/en/referrals" || p === "/admin/referidos";
}
