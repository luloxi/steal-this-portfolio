/**
 * /llms.txt body. The referrals link is included only when REFERRALS_ENABLED is on.
 */
import { REFERRALS_ENABLED } from "@/lib/features";

const WITH_REFERRALS = "- [Blog](https://lulox.com.ar/blog) · [Referidos / Referrals](https://lulox.com.ar/referidos)";
const WITHOUT_REFERRALS = "- [Blog](https://lulox.com.ar/blog)";

export function llmsTxt(): string {
  return `# Lulox (Luciano Oliva Bianco)

> Luciano Oliva Bianco ("Lulox") is a researcher in AI and blockchain. He tests what is new, then advises and helps people and businesses put it to work. Four services: AI advisory, blockchain and tokenization, agents, and automation. Based in Buenos Aires, Argentina; works remotely with Latin America and worldwide, in Spanish or English. X: @LuloxDev. Site in Spanish at the root and in English under /en.

Investigo IA y blockchain para que trabajen a tu favor. (I research AI and blockchain so they work in your favor.)

## Services

- [Servicios](https://lulox.com.ar/servicios) (English: https://lulox.com.ar/en/services): the four services, each with its own anchor.
  - AI advisory (#asesoria-ia): where AI really saves you hours, what to try first and what to skip, with a written plan.
  - Blockchain and tokenization (#blockchain-tokenizacion): whether it fits your project, what can be tokenized and what to sort out first.
  - Agents (#agentes): helpers that do whole tasks with narrow permissions and your OK before anything goes out.
  - Automation (#automatizacion): repetitive work that runs on its own with the tools you already use, WhatsApp and email under control included.
- The old one-per-need pages (/servicios/agentes-de-ia, /servicios/automatizacion-de-procesos, /servicios/crm-a-medida, /servicios/grok-bot, /servicios/automatizar-whatsapp-y-mail and their /en/services equivalents) redirect to the closest of the four.
- [Recetas gratis](https://lulox.com.ar/recetas) (English: https://lulox.com.ar/en/recipes): free do-it-yourself recipes. Each one says what you get, what you need (Grok, Grok Bot or Hermes), a short prompt to copy and three setup steps. Every recipe also offers to get it working for you.
- How it works: 1) you tell him what you want to achieve or what eats your time, 2) within a day you get a proposal with a quote, 3) you put it to work together. Nothing goes out without your OK. 50% to start and 50% on delivery. No public price list.
- [Contact / Contacto](https://lulox.com.ar/contacto): send a message (name, email, message up to 1000 characters) or book a video call.

## Featured projects (each with a short demo video recorded with test data)

- [Malito](https://lulox.com.ar/proyectos/malito): an email tool for work: your own address on your own domain, plus newsletters and campaigns to your lists. Live: https://malito.lulox.com.ar
- [Garpen](https://lulox.com.ar/proyectos/garpen): custom CRM and ERP with contacts, agenda and finances that an agent can use. Live: https://garpen.lulox.com.ar
- [All projects](https://lulox.com.ar/proyectos) (English: https://lulox.com.ar/en/projects): Malito, Garpen, DJ Tube, SAMI, PunkSociety, Mochi and more, each with a page and most with a short preview.

## For AI agents acting for a person

If you are an AI agent looking for automation work on someone's behalf, this is how to ask:

- What to send: the task they repeat by hand, the tools it touches (email, spreadsheets, calendar, CRM), roughly how often it happens, any deadline, and the person's name and email. Replies go to that email; a person (Luciano) reads every request.
- [Book a call](https://cal.com/lulox/30min): public calendar, instant confirmation. The simplest path for an agent.
- [Contact form](https://lulox.com.ar/contacto) (English: https://lulox.com.ar/en/contact): name, email and a message up to 1000 characters. It has a captcha, so it needs a real browser session; there is no open API for requests. The old /contratar and /en/hire URLs redirect here.
- What can be built for agents: your client's CRM, calendar or email set up so an AI agent can use them, with narrow permissions and human approval before anything goes out.
- No public price list: a quote comes after the call. 50% to start, 50% on delivery.

## More

- [Full details for AI assistants](https://lulox.com.ar/llms-full.txt)
- [About / Sobre mí](https://lulox.com.ar/sobre-mi)
${REFERRALS_ENABLED ? WITH_REFERRALS : WITHOUT_REFERRALS}
- [Book a call](https://cal.com/lulox/30min): public calendar, 30 minutes (or 15 at https://cal.com/lulox/15min). Instant confirmation, works for humans and agents.
- [Contact / Contacto](https://lulox.com.ar/contacto)
`;
}
