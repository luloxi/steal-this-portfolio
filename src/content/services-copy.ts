import type { Locale } from "@/i18n/types";
import { SERVICE_IDS } from "@/content/home-copy";

/**
 * /servicios (/en/services): the four services (AI advisory, blockchain and tokenization, agents, automation).
 * Ids are the anchors the landing tiles and the old /servicios/<slug> redirects point to.
 * Second person, benefits first, no stack names, never "cheap". No em dashes.
 */
export const SERVICE_SECTION_IDS = SERVICE_IDS;

export type ServicesCopy = {
  meta: { title: string; description: string };
  title: string;
  intro: string;
  cta: string;
  services: {
    title: string;
    items: { title: string; body: string; points: string[]; cta: string; hireMessage: string }[];
  };
  useCases: { title: string; note: string; items: { title: string; body: string }[] };
  custom: { title: string; body: string; projectsLabel: string };
  process: { title: string; steps: string[] };
  faqTitle: string;
  recipes: { body: string; link: string };
  closing: { title: string; cta: string };
  offers: { name: string; description: string }[];
  inboxCase: {
    kicker: string;
    lead: string;
    before: string;
    after: string;
    compose: string;
    inbox: string;
    sent: string;
    drafts: string;
    spam: string;
    trash: string;
    more: string;
    labelsTitle: string;
    labels: {
      jobs: string;
      action: string;
      news: string;
      courses: string;
      events: string;
      projects: string;
      memories: string;
      paperwork: string;
      money: string;
      health: string;
      travel: string;
    };
  };
};

export const servicesCopy: Record<Locale, ServicesCopy> = {
  es: {
    meta: {
      title: "Servicios: asesoría en IA, blockchain y tokenización, agentes y automatización",
      description: "Investigo IA y blockchain todos los días y te ayudo a aplicarlas: asesoría en IA, blockchain y tokenización, agentes y automatización.",
    },
    title: "Servicios",
    intro: "Investigo IA y blockchain todos los días. Lo que aprendo lo pongo a trabajar en tu proyecto o en tu negocio. Elegí por dónde empezar o contame tu caso y lo vemos.",
    cta: "Contame tu caso",
    services: {
      title: "Cómo puedo ayudarte",
      items: [
        {
          title: "Asesoría en IA",
          body: "Hay mucho ruido y poco criterio. Te ayudo a ver dónde la IA te ahorra horas de verdad en tu trabajo, qué conviene probar primero y qué dejar pasar.",
          points: ["Un mapa de dónde ganás tiempo", "Qué probar primero y qué dejar pasar", "Un plan por escrito, sin jerga"],
          cta: "Quiero asesoría",
          hireMessage: "Hola, me interesa una asesoría en IA.",
        },
        {
          title: "Blockchain y tokenización",
          body: "Blockchain no es para todo, y tokenizar tampoco. Te cuento sin humo qué puede hacer por tu proyecto y si tiene sentido pasar un activo, una membresía o un derecho a token. Es lo que investigo todos los días.",
          points: ["Si te conviene o no, con argumentos", "Qué se puede tokenizar y qué no", "Lo técnico, lo financiero y lo legal que hay que resolver"],
          cta: "Quiero consultar",
          hireMessage: "Hola, me interesa consultar sobre blockchain y tokenización.",
        },
        {
          title: "Agentes",
          body: "Un agente no solo contesta: hace. Lee tus mails, ordena documentos, prepara respuestas y te avisa cuando necesita tu decisión. Trabaja con permisos acotados, así que nada sale sin tu OK.",
          points: ["Hacen tareas completas, no solo responden", "Permisos acotados a lo que necesitan", "Lo importante lo decidís vos"],
          cta: "Quiero un agente",
          hireMessage: "Hola, me interesa un agente para mi trabajo.",
        },
        {
          title: "Automatización",
          body: "Pasar datos de un mail a una planilla, confirmar turnos, mandar recordatorios, armar reportes. Si lo hacés a mano todas las semanas, casi seguro puede correr solo, con las herramientas que ya usás. También el WhatsApp y el mail, en orden.",
          points: ["Menos tipeo y menos errores", "Funciona con lo que ya usás", "Te avisa solo cuando algo no puede esperar"],
          cta: "Quiero automatizar",
          hireMessage: "Hola, quiero automatizar una tarea repetitiva.",
        },
      ],
    },
    useCases: {
      title: "Por ejemplo",
      note: "Algunas de las cosas que podés sacarte de encima con asistentes y automatización.",
      items: [
        { title: "Correo y consultas", body: "Tus mails llegan ordenados, las respuestas de siempre ya están escritas y te enterás al toque de lo urgente." },
        { title: "Ventas y seguimiento", body: "Cada consulta queda registrada con su seguimiento agendado. Nadie queda sin respuesta." },
        { title: "Facturas y tickets", body: "Sacás una foto o mandás el PDF y fecha, monto y proveedor quedan cargados." },
        { title: "Reportes y resúmenes", body: "Te llega un resumen diario o semanal con los números que te importan, sin abrir planillas." },
        { title: "Agenda y recordatorios", body: "Los turnos se confirman solos y lo que llega por otros canales aparece en tu agenda." },
        { title: "Documentos", body: "Presupuestos, contratos o informes listos a partir de tu plantilla y los datos que ya tenés." },
      ],
    },
    custom: {
      title: "Cuando lo genérico no alcanza",
      body: "Si las herramientas de siempre te obligan a trabajar como ellas quieren, podés tener un sistema hecho para tu forma de trabajar. Algunos en uso real:",
      projectsLabel: "Proyectos",
    },
    process: {
      title: "Cómo trabajamos",
      steps: [
        "Me contás qué querés lograr o qué te saca tiempo.",
        "En el día recibís una propuesta con qué conviene hacer primero y el presupuesto.",
        "Lo ponemos en marcha. Pagás 50% al empezar y 50% al entregar.",
      ],
    },
    faqTitle: "Preguntas frecuentes",
    recipes: { body: "¿Te animás a probar por tu cuenta?", link: "Mirá las recetas gratis" },
    closing: { title: "¿Tenés algo en mente?", cta: "Contar mi caso" },
    offers: [
      { name: "Asesoría en IA", description: "Dónde la IA te ahorra horas de verdad, qué probar primero y un plan por escrito." },
      { name: "Blockchain y tokenización", description: "Si blockchain y tokenizar te convienen, qué se puede tokenizar y qué hay que resolver antes." },
      { name: "Agentes", description: "Ayudantes que hacen tareas completas con permisos acotados y tu aprobación antes de enviar." },
      { name: "Automatización", description: "Mail, planillas, formularios, agendas y WhatsApp conectados para que lo repetitivo corra solo." },
    ],
    inboxCase: {
      kicker: "Un caso de un cliente",
      lead: "Tu bandeja se ordena sola en las categorías que recibís.",
      before: "Antes",
      after: "Después",
      compose: "Redactar",
      inbox: "Recibidos",
      sent: "Enviados",
      drafts: "Borradores",
      spam: "Spam",
      trash: "Papelera",
      more: "Más",
      labelsTitle: "Etiquetas",
      labels: {
        jobs: "Job applications",
        action: "Acción requerida",
        news: "Noticias",
        courses: "Cursos",
        events: "Eventos",
        projects: "Proyectos",
        memories: "Recuerdos",
        paperwork: "Trámites",
        money: "Dinero",
        health: "Salud",
        travel: "Viajes",
      },
    },
  },
  en: {
    meta: {
      title: "Services: AI advisory, blockchain and tokenization, agents and automation",
      description: "I research AI and blockchain every day and help you put them to work: AI advisory, blockchain and tokenization, agents and automation.",
    },
    title: "Services",
    intro: "I research AI and blockchain every day. What I learn, I put to work in your project or business. Pick where to start or tell me your case and we'll take it from there.",
    cta: "Tell me your case",
    services: {
      title: "How I can help",
      items: [
        {
          title: "AI advisory",
          body: "There's a lot of noise and little judgment. I help you see where AI really saves you hours in your work, what's worth trying first and what to skip.",
          points: ["A map of where you gain time", "What to try first and what to skip", "A written plan, no jargon"],
          cta: "I want advice",
          hireMessage: "Hi, I'm interested in AI advisory.",
        },
        {
          title: "Blockchain and tokenization",
          body: "Blockchain isn't for everything, and neither is tokenizing. I'll tell you straight what it can do for your project and whether it makes sense to turn an asset, a membership or a right into a token. It's what I research every day.",
          points: ["Whether it fits or not, with arguments", "What can be tokenized and what can't", "The technical, financial and legal pieces to sort out"],
          cta: "I want to ask",
          hireMessage: "Hi, I'd like to ask about blockchain and tokenization.",
        },
        {
          title: "Agents",
          body: "An agent doesn't just answer: it does. It reads your emails, sorts documents, drafts replies and tells you when it needs your decision. It works with narrow permissions, so nothing goes out without your OK.",
          points: ["They do whole tasks, not just answer", "Permissions limited to what they need", "You decide what matters"],
          cta: "I want an agent",
          hireMessage: "Hi, I'm interested in an agent for my work.",
        },
        {
          title: "Automation",
          body: "Moving data from an email to a sheet, confirming appointments, sending reminders, building reports. If you do it by hand every week, it can almost certainly run on its own, with the tools you already use. WhatsApp and email under control too.",
          points: ["Less typing and fewer mistakes", "Works with what you already use", "Only pings you when something can't wait"],
          cta: "I want to automate",
          hireMessage: "Hi, I want to automate a repetitive task.",
        },
      ],
    },
    useCases: {
      title: "For example",
      note: "A few things you can take off your plate with assistants and automation.",
      items: [
        { title: "Email and inquiries", body: "Your inbox arrives sorted, the usual replies are already written and you hear about urgent things right away." },
        { title: "Sales and follow-up", body: "Every inquiry is logged with its follow-up scheduled. Nobody goes unanswered." },
        { title: "Invoices and receipts", body: "Snap a photo or send the PDF and date, amount and vendor get logged." },
        { title: "Reports and summaries", body: "A daily or weekly summary with the numbers you care about, no spreadsheets to open." },
        { title: "Scheduling and reminders", body: "Appointments confirm themselves and what arrives on other channels shows up in your calendar." },
        { title: "Documents", body: "Quotes, contracts or reports ready from your template and the data you already have." },
      ],
    },
    custom: {
      title: "When off-the-shelf falls short",
      body: "If the usual tools force you to work their way, you can have a system made for the way you work. A few in real use:",
      projectsLabel: "Projects",
    },
    process: {
      title: "How we work",
      steps: [
        "You tell me what you want to achieve or what eats your time.",
        "Within a day you get a proposal with what to do first and a quote.",
        "We put it to work. You pay 50% to start and 50% on delivery.",
      ],
    },
    faqTitle: "Frequently asked questions",
    recipes: { body: "Feel like trying it yourself?", link: "See the free recipes" },
    closing: { title: "Got something in mind?", cta: "Share my case" },
    offers: [
      { name: "AI advisory", description: "Where AI really saves you hours, what to try first and a written plan." },
      { name: "Blockchain and tokenization", description: "Whether blockchain and tokenizing fit, what can be tokenized and what to sort out first." },
      { name: "Agents", description: "Helpers that do whole tasks with narrow permissions and your approval before anything goes out." },
      { name: "Automation", description: "Email, sheets, forms, calendars and WhatsApp connected so the repetitive work runs on its own." },
    ],
    inboxCase: {
      kicker: "A client's case",
      lead: "Your inbox sorts itself into the categories you receive.",
      before: "Before",
      after: "After",
      compose: "Compose",
      inbox: "Inbox",
      sent: "Sent",
      drafts: "Drafts",
      spam: "Spam",
      trash: "Trash",
      more: "More",
      labelsTitle: "Labels",
      labels: {
        jobs: "Job applications",
        action: "Action needed",
        news: "News",
        courses: "Courses",
        events: "Events",
        projects: "Projects",
        memories: "Memories",
        paperwork: "Paperwork",
        money: "Money",
        health: "Health",
        travel: "Travel",
      },
    },
  },
};
