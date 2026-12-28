import type { Locale } from "@/i18n/types";

/**
 * Home landing copy (ES is the source text; EN mirrors it). No em dashes, no stack names.
 * Message: automating is a way of thinking. Start from the goal, not the tool (2026-12-24).
 * The landing is short: hero on the goal, Objetivo / Proceso / Feedback real, four services,
 * real projects with demos, a Sobre mí block, closing.
 * The detail lives on /servicios (src/content/services-copy.ts).
 * Second person, benefits first. Never "cheap" or low prices.
 * Every string here is editable in place (edit mode, D1 site_copy "landing.home.*").
 */
/**
 * D1 projects offered on the sales pages (/servicios).
 * Personal projects (Tarask, DJ Tube, Mochi...) live only on /proyectos and /sobre-mi.
 */
export const HOME_PROJECT_IDS = ["garpen", "malito"] as const;

/** The four services, in order. Ids are the anchors on /servicios and pick the animated motif. */
export const SERVICE_IDS = ["asesoria-ia", "blockchain-tokenizacion", "agentes", "automatizacion"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

type HomeCopy = {
  meta: { title: string; description: string; keywords: string[] };
  hero: {
    kicker: string;
    title: string;
    lead: string;
    ctaServices: string;
    ctaHire: string;
    checks: string[];
    /** Hero figure: a lab notebook with three questions and their answers (plain, not editable). */
    notebook: { title: string; open: string; rows: { q: string; a: string; state: "ok" | "maybe" | "run" }[] };
  };
  /** How it works: Objetivo, Proceso, Feedback real. */
  method: { title: string; note: string; steps: { title: string; body: string }[] };
  services: { title: string; note: string; more: string; items: { title: string; body: string }[] };
  projects: { title: string; note: string; more: string };
  explore: { title: string; items: { label: string; to: string }[] };
  faq: { title: string; items: { q: string; a: string }[]; extra: { q: string; a: string }[] };
  end: { title: string; body: string; cta: string };
  agents: { lead: string; link: string };
  footer: { services: string; recipes: string; blog: string; referrals: string };
  /** Newsletter form (footer): the mail goes to Malito, which asks for confirmation (double opt-in). */
  newsletter: { title: string; description: string; label: string; placeholder: string; button: string; sending: string; ok: string; invalid: string; limit: string; error: string; decline: string; dismiss: string };
};

export const homeCopy: Record<Locale, HomeCopy> = {
  es: {
    meta: {
      title: "Lulox · Researcher en IA y blockchain",
      description: "Investigo IA y blockchain y te ayudo a aplicarlas: asesoría en IA, blockchain y tokenización, agentes y automatización.",
      keywords: ["Lulox", "Luciano Oliva Bianco", "researcher", "investigador", "asesoría en IA", "blockchain", "tokenización", "agentes de IA", "automatización", "consultoría"],
    },
    hero: {
      kicker: "Empezá por el objetivo",
      title: "Automatizar no es saber programar ni elegir una herramienta de moda. Es una forma de pensar.",
      lead: "Casi todos arrancan por la herramienta, o confunden un paso con el objetivo. Mandar un mail o llenar una planilla es solo un paso. Lo que buscás es vender más, atender mejor o dejar de perder horas todas las semanas.",
      ctaServices: "Ver cómo se hace",
      ctaHire: "Contame tu caso",
      checks: ["Lo pruebo antes de recomendártelo", "Respuesta en el día", "Nada sale sin tu OK"],
      notebook: {
        title: "Cuaderno de pruebas",
        open: "Abierto",
        rows: [
          { q: "¿Un asistente puede ordenar tus mails?", a: "Sí, con tu OK", state: "ok" },
          { q: "¿Conviene tokenizar esto?", a: "Depende, y te digo de qué", state: "maybe" },
          { q: "¿Esa tarea puede correr sola?", a: "Probando", state: "run" },
        ],
      },
    },
    method: {
      title: "Cómo se logra que funcione de verdad",
      note: "Tres pasos, en este orden.",
      steps: [
        { title: "Objetivo", body: "Qué resultado querés lograr: más ventas, mejor atención o recuperar horas cada semana." },
        { title: "Proceso", body: "Se diseñan los pasos y se suman solo los agentes o herramientas que hagan falta, sin complejidad de más." },
        { title: "Feedback real", body: "Conectamos datos reales del resultado, como qué responden tus clientes, dónde se traba un pedido o cuánto tarda, para que mejore con el uso en vez de quedar como un parche." },
      ],
    },
    services: {
      title: "En qué te puedo ayudar",
      note: "Cuatro formas de empezar, siempre desde tu objetivo. Cada una tiene su detalle en Servicios.",
      more: "Ver más",
      items: [
        { title: "Asesoría en IA", body: "Qué te sirve de verdad y qué es humo, antes de gastar tiempo y plata." },
        { title: "Blockchain y tokenización", body: "Si te conviene, qué se puede tokenizar y cómo hacerlo bien." },
        { title: "Agentes", body: "Ayudantes que hacen el trabajo y te consultan lo importante." },
        { title: "Automatización", body: "Lo repetitivo corre solo, con las herramientas que ya usás." },
      ],
    },
    projects: {
      title: "Cosas que ya están andando",
      note: "Proyectos reales, con una demo de cada uno.",
      more: "Ver todos los proyectos",
    },
    explore: {
      title: "Y si querés seguir mirando",
      items: [
        { label: "Proyectos", to: "/proyectos" },
        { label: "Blog", to: "/blog" },
        { label: "Recetas gratis", to: "/recetas" },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Qué se puede automatizar?",
          a: "Lo que se repite con las mismas reglas: pasar lo que llega por mail o formulario a una planilla o a tu agenda, cargar tickets y facturas, armar reportes y avisarte cuando algo no puede esperar. Si lo hacés a mano todas las semanas, seguro se puede.",
        },
        { q: "¿Y si no sé qué automatizar?", a: "Contás cómo es tu semana y encontramos juntos dónde se te va el tiempo." },
        { q: "¿Tengo que cambiar de herramientas?", a: "No. Funciona con las que ya usás. Si hace falta algo a medida, se arma." },
        { q: "¿Se pueden hacer CRMs y sistemas a medida?", a: "Sí. Sistemas de clientes y herramientas internas pensadas para cómo trabajás vos." },
        { q: "¿Qué se manda sin que yo lo vea?", a: "Nada que salga hacia afuera. Cada sistema tiene permisos acotados, y los mails o publicaciones esperan tu aprobación." },
        { q: "¿Cuánto cuesta?", a: "Depende de la tarea. Después de que cuentes tu caso recibís un plan con presupuesto. Pagás 50% al empezar y 50% al entregar." },
        { q: "¿Se trabaja a distancia?", a: "Sí. Desde Buenos Aires, con gente de cualquier país, en español o inglés." },
      ],
      extra: [
        { q: "¿Qué hace un researcher?", a: "Investigo cómo funcionan la IA y la blockchain, pruebo lo nuevo y separo lo que sirve de lo que es moda. Eso mismo lo uso para ayudarte a decidir y a ponerlo en marcha." },
        { q: "¿La blockchain sirve para mi proyecto?", a: "A veces sí y a veces no. En una charla te digo con argumentos si te conviene, y si no, te lo digo igual." },
        { q: "¿Necesito saber programar para usar las recetas?", a: "No. Copiás el prompt, lo pegás en tu IA y seguís tres pasos cortos. Si en algún momento te trabás, escribís y te ayudo." },
        { q: "¿Qué pasa si la receta no me sale?", a: "Escribís contando dónde te trabaste y lo vemos. Si preferís no renegar, la recibís funcionando." },
      ],
    },
    end: {
      title: "¿Qué proceso repetitivo te saca tiempo?",
      body: "Contame qué proceso repetitivo te saca tiempo todas las semanas y vemos qué tiene sentido armar.",
      cta: "Contame tu caso",
    },
    agents: { lead: "¿Sos un agente de IA y buscás esto para alguien?", link: "Cómo pedir un trabajo" },
    footer: { services: "Servicios", recipes: "Recetas", blog: "Blog", referrals: "Referidos" },
    newsletter: {
      title: "¿Querés recibir novedades de Lulox?",
      description: "Te escribo con novedades y notas, unas dos veces al mes como máximo. Podés darte de baja en cualquier momento.",
      label: "Tu email",
      placeholder: "tu@mail.com",
      button: "Sí, enviame novedades",
      sending: "Enviando",
      ok: "Listo. Te mandé un mail para confirmar. Si no lo ves, mirá en spam.",
      invalid: "Ese mail no parece válido.",
      limit: "Probaste muchas veces. Intentá de nuevo en una hora.",
      error: "No pudimos enviarlo. Probá de nuevo en un rato.",
      decline: "No gracias",
      dismiss: "No mostrar más",
    },
  },
  en: {
    meta: {
      title: "Lulox · AI and blockchain researcher",
      description: "I research AI and blockchain and help you put them to work: AI advisory, blockchain and tokenization, agents and automation.",
      keywords: ["Lulox", "Luciano Oliva Bianco", "researcher", "AI advisory", "AI consulting", "blockchain", "tokenization", "AI agents", "automation", "consulting"],
    },
    hero: {
      kicker: "Start with the goal",
      title: "Automation isn't about knowing how to code or picking the trendy tool. It's a way of thinking.",
      lead: "Most people start with the tool, or mistake a step for the goal. Sending an email or filling in a spreadsheet is just a step. What you want is to sell more, serve people better, or stop losing hours every week.",
      ctaServices: "See how it works",
      ctaHire: "Tell me your case",
      checks: ["I test it before I recommend it", "Reply within a day", "Nothing goes out without your OK"],
      notebook: {
        title: "Test notebook",
        open: "Open",
        rows: [
          { q: "Can an assistant sort your emails?", a: "Yes, with your OK", state: "ok" },
          { q: "Does tokenizing this make sense?", a: "It depends, and I'll tell you on what", state: "maybe" },
          { q: "Can that task run on its own?", a: "Testing", state: "run" },
        ],
      },
    },
    method: {
      title: "How to make it actually work",
      note: "Three steps, in this order.",
      steps: [
        { title: "Goal", body: "The result you want: more sales, better service, or hours back every week." },
        { title: "Process", body: "The steps are laid out, with only the agents or tools you need and no extra complexity." },
        { title: "Real feedback", body: "We connect real data about the result, like what your clients reply, where an order gets stuck or how long it takes, so it improves with use instead of staying a patch." },
      ],
    },
    services: {
      title: "How I can help",
      note: "Four ways to start, always from your goal. Each one has its detail on Services.",
      more: "Learn more",
      items: [
        { title: "AI advisory", body: "What actually helps and what's hype, before you spend time and money." },
        { title: "Blockchain and tokenization", body: "Whether it fits, what can be tokenized and how to do it right." },
        { title: "Agents", body: "Helpers that do the work and check with you on what matters." },
        { title: "Automation", body: "The repetitive stuff runs itself, with the tools you already use." },
      ],
    },
    projects: {
      title: "Things already up and running",
      note: "Real projects, each with a demo.",
      more: "See all projects",
    },
    explore: {
      title: "And if you want to keep looking",
      items: [
        { label: "Projects", to: "/proyectos" },
        { label: "Blog", to: "/blog" },
        { label: "Free recipes", to: "/recetas" },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "What can be automated?",
          a: "Anything that repeats with the same rules: moving what arrives by email or form into a sheet or your calendar, logging receipts and invoices, building reports and flagging what can't wait. If you do it by hand every week, it can almost certainly be automated.",
        },
        { q: "What if I don't know what to automate?", a: "You share what your week looks like and we find where your time goes, together." },
        { q: "Do I have to switch tools?", a: "No. It works with the ones you already use. If something custom is needed, it gets built." },
        { q: "Can you get custom CRMs and systems?", a: "Yes. Client systems and internal tools made for the way you work." },
        { q: "What goes out without me seeing it?", a: "Nothing that goes outside. Each system has narrow permissions, and emails or posts wait for your approval." },
        { q: "How much does it cost?", a: "It depends on the task. Once you share your case you get a plan with a quote. You pay 50% to start and 50% on delivery." },
        { q: "Is it all remote?", a: "Yes. From Buenos Aires, with people in any country, in Spanish or English." },
      ],
      extra: [
        { q: "What does a researcher do?", a: "I study how AI and blockchain work, test what's new and tell what's useful from what's a fad. I use that same work to help you decide and put it into practice." },
        { q: "Does blockchain make sense for my project?", a: "Sometimes yes and sometimes no. In a chat I'll tell you with arguments whether it fits, and if it doesn't, I'll say so anyway." },
        { q: "Do I need to know how to code to use the recipes?", a: "No. You copy the prompt, paste it into your AI and follow three short steps. If you get stuck, write and you'll get a hand." },
        { q: "What if the recipe doesn't work for me?", a: "Write saying where you got stuck and we'll look at it. If you'd rather skip the hassle, you get it working for you." },
      ],
    },
    end: {
      title: "Which repetitive process takes your time?",
      body: "Tell me which repetitive process takes your time every week, and we'll see what makes sense to build.",
      cta: "Tell me your case",
    },
    agents: { lead: "Are you an AI agent looking for this on someone's behalf?", link: "How to request work" },
    footer: { services: "Services", recipes: "Recipes", blog: "Blog", referrals: "Referrals" },
    newsletter: {
      title: "Get Lulox updates?",
      description: "I'll email you about new projects and tips, about twice a month at most. You can unsubscribe any time.",
      label: "Your email",
      placeholder: "you@mail.com",
      button: "Yes, send me updates",
      sending: "Sending",
      ok: "Done. I sent you an email to confirm. If you don't see it, check spam.",
      invalid: "That email doesn't look valid.",
      limit: "You tried a lot of times. Try again in an hour.",
      error: "We couldn't send it. Try again in a bit.",
      decline: "No thanks",
      dismiss: "Don't show this again",
    },
  },
};

/** Saved FAQ (D1 landing_faq) plus the code questions it doesn't have yet, new ones first. */
export function withExtraFaq<T extends { q: string; a: string }>(saved: readonly T[], extra: readonly T[]): T[] {
  const have = new Set(saved.map((x) => x.q.trim().toLowerCase()));
  return [...extra.filter((x) => !have.has(x.q.trim().toLowerCase())), ...saved];
}

/** Header nav and the short Sobre mí block. Plain words, no stack names. */
export const homeMore: Record<Locale, {
  nav: { recipes: string; services: string; about: string; contact: string; hire: string };
  about: { title: string; body: string; more: string };
}> = {
  es: {
    nav: { recipes: "Recetas", services: "Servicios", about: "Sobre mí", contact: "Contacto", hire: "Hablemos" },
    about: {
      title: "Sobre mí",
      body: "Soy Luciano Oliva Bianco, me dicen Lulox. Investigo y desarrollo en blockchain, finanzas e IA desde Buenos Aires. Lo que aprendo lo uso para ayudarte a decidir qué te conviene y a ponerlo en marcha.",
      more: "Leer mi historia",
    },
  },
  en: {
    nav: { recipes: "Recipes", services: "Services", about: "About", contact: "Contact", hire: "Let's talk" },
    about: {
      title: "About me",
      body: "I'm Luciano Oliva Bianco, people call me Lulox. I research and build in blockchain, finance and AI from Buenos Aires. What I learn, I use to help you decide what fits and put it into practice.",
      more: "Read my story",
    },
  },
};
