import { llmsTxt } from "@/content/llms";

export const dynamic = "force-static";

/** Short context for AI agents. The referrals link follows REFERRALS_ENABLED. */
export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
}
