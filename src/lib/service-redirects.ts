/**
 * The old /servicios/<slug> pages (and /en/services/<slug>) now live as sections
 * of /servicios (AI advisory, blockchain and tokenization, agents, automation).
 * 301s keep links and search results working; the hash lands on the card.
 * Each old page goes to the closest of the four services.
 */
const PAIRS: readonly (readonly [es: string, en: string, id: string])[] = [
  ["agentes-de-ia", "ai-agents", "agentes"],
  ["automatizacion-de-procesos", "process-automation", "automatizacion"],
  ["crm-a-medida", "custom-crm", "automatizacion"],
  ["grok-bot", "grok-bot", "agentes"],
  ["automatizar-whatsapp-y-mail", "whatsapp-and-email-automation", "automatizacion"],
];

export const SERVICE_REDIRECTS: readonly (readonly [from: string, to: string])[] = PAIRS.flatMap(([es, en, id]) => [
  [`/servicios/${es}`, `/servicios#${id}`],
  [`/en/services/${en}`, `/en/services#${id}`],
]);
