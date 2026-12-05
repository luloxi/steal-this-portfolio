import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { askOwnListed } from "@/lib/newsletter-prompt";
import { getViewer } from "@/lib/viewer";

export const dynamic = "force-dynamic";

/** The front never sends an email: we only look up the signed-in session. */
export async function GET() {
  const viewer = await getViewer();
  if (!viewer?.email) return NextResponse.json({ listed: false, session: false });
  try {
    const { env } = await getCloudflareContext({ async: true });
    const secret = (env as { NEWSLETTER_SITE_SECRET?: string }).NEWSLETTER_SITE_SECRET?.trim();
    if (!secret) return NextResponse.json({ listed: false, session: true });
    const listed = await askOwnListed(secret, viewer.email);
    return NextResponse.json({ listed, session: true });
  } catch {
    return NextResponse.json({ listed: false, session: true });
  }
}
