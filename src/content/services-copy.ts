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
  closing: { title: string; cta: string };
  offers: { name: string; description: string }[];
};

export const servicesCopy: Record<Locale, ServicesCopy> = {
  es: {
    meta: {
      title: "Servicios: asesoría en IA, blockchain y tokenización, agentes y automatización",
      description: "Investigo IA y blockchain todos los días y te ayudo a aplicarlas: asesoría en IA, blockchain y tokenización, agentes y automatización.",
    },
    title: "Servicios",
    intro: "Consultoría y desarrollo de proyectos con IA, blockchain y automatización.",
    cta: "Contame tu caso",
    services: {
      title: "Cómo puedo ayudarte",
      items: [
        {
          title: "Asesoría en IA",
          body: "Reviso tus tareas para ver cuáles se pueden hacer con IA y te propongo una prueba.",
          points: ["Revisión de las tareas que repetís", "Qué probar primero y qué dejar pasar", "Un plan por escrito"],
          cta: "Quiero asesoría",
          hireMessage: "Hola, me interesa una asesoría en IA.",
        },
        {
          title: "Blockchain y tokenización",
          body: "Analizo si conviene registrar un activo, una membresía o un derecho como token en una blockchain.",
          points: ["Si te conviene o no, con argumentos", "Qué se puede tokenizar y qué no", "Lo técnico, lo financiero y lo legal que hay que resolver"],
          cta: "Quiero consultar",
          hireMessage: "Hola, me interesa consultar sobre blockchain y tokenización.",
        },
        {
          title: "Agentes",
          body: "Un agente lee tus mails, ordena documentos, prepara respuestas y te avisa cuando necesita tu decisión. Trabaja con permisos acotados, así que nada sale sin tu OK.",
          points: ["Ejecución de tareas de principio a fin", "Permisos acotados a lo que necesitan", "Lo importante lo decidís vos"],
          cta: "Quiero un agente",
          hireMessage: "Hola, me interesa un agente para mi trabajo.",
        },
        {
          title: "Automatización",
          body: "Pasar datos de un mail a una planilla, confirmar turnos, mandar recordatorios, armar reportes. Se pueden automatizar tareas manuales con las herramientas que usás, incluidos WhatsApp y el correo.",
          points: ["Menos tipeo y menos errores", "Funciona con lo que ya usás", "Te avisa solo cuando algo no puede esperar"],
          cta: "Quiero automatizar",
          hireMessage: "Hola, quiero automatizar una tarea repetitiva.",
        },
      ],
    },
    useCases: {
      title: "Por ejemplo",
      note: "Tareas que se pueden automatizar.",
      items: [
        { title: "Correo y consultas", body: "Tus mails llegan ordenados, las respuestas de siempre ya están escritas y te enterás al toque de lo urgente." },
        { title: "Ventas y seguimiento", body: "Cada consulta queda registrada con su seguimiento agendado. El sistema avisa cuando una consulta sigue pendiente." },
        { title: "Facturas y tickets", body: "Sacás una foto o mandás el PDF y fecha, monto y proveedor quedan cargados." },
        { title: "Reportes y resúmenes", body: "Te llega un resumen diario o semanal con los números que te importan, sin abrir planillas." },
        { title: "Agenda y recordatorios", body: "Los turnos se confirman solos y lo que llega por otros canales aparece en tu agenda." },
        { title: "Documentos", body: "Presupuestos, contratos o informes listos a partir de tu plantilla y los datos que ya tenés." },
      ],
    },
    custom: {
      title: "Sistemas a medida",
      body: "Desarrollo de sistemas adaptados a tu forma de trabajar. Algunos proyectos:",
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
    closing: { title: "Contacto", cta: "Contar mi caso" },
    offers: [
      { name: "Asesoría en IA", description: "Revisión de tareas para usar IA y un plan por escrito." },
      { name: "Blockchain y tokenización", description: "Si blockchain y tokenizar te convienen, qué se puede tokenizar y qué hay que resolver antes." },
      { name: "Agentes", description: "Ayudantes que hacen tareas completas con permisos acotados y tu aprobación antes de enviar." },
      { name: "Automatización", description: "Mail, planillas, formularios, agendas y WhatsApp conectados para que lo repetitivo corra solo." },
    ],
  },
  en: {
    meta: {
      title: "Services: AI advisory, blockchain and tokenization, agents and automation",
      description: "I research AI and blockchain every day and help you put them to work: AI advisory, blockchain and tokenization, agents and automation.",
    },
    title: "Services",
    intro: "Consulting and development for AI, blockchain and automation projects.",
    cta: "Tell me your case",
    services: {
      title: "How I can help",
      items: [
        {
          title: "AI advisory",
          body: "I review your tasks to see which ones AI can handle and suggest a trial.",
          points: ["A review of your repeated tasks", "What to try first and what to skip", "A written plan"],
          cta: "I want advice",
          hireMessage: "Hi, I'm interested in AI advisory.",
        },
        {
          title: "Blockchain and tokenization",
          body: "I assess whether to record an asset, membership or right as a token on a blockchain.",
          points: ["Whether it fits or not, with arguments", "What can be tokenized and what can't", "The technical, financial and legal pieces to sort out"],
          cta: "I want to ask",
          hireMessage: "Hi, I'd like to ask about blockchain and tokenization.",
        },
        {
          title: "Agents",
          body: "An agent reads your emails, sorts documents, drafts replies and tells you when it needs your decision. It works with narrow permissions, so nothing goes out without your OK.",
          points: ["Completion of tasks from start to finish", "Permissions limited to what they need", "You decide what matters"],
          cta: "I want an agent",
          hireMessage: "Hi, I'm interested in an agent for my work.",
        },
        {
          title: "Automation",
          body: "Moving data from an email to a sheet, confirming appointments, sending reminders, building reports. Manual tasks can be automated with the tools you use, including WhatsApp and email.",
          points: ["Less typing and fewer mistakes", "Works with what you already use", "Only pings you when something can't wait"],
          cta: "I want to automate",
          hireMessage: "Hi, I want to automate a repetitive task.",
        },
      ],
    },
    useCases: {
      title: "For example",
      note: "Tasks that can be automated.",
      items: [
        { title: "Email and inquiries", body: "Your inbox arrives sorted, the usual replies are already written and you hear about urgent things right away." },
        { title: "Sales and follow-up", body: "Every inquiry is logged with its follow-up scheduled. The system flags inquiries that are still pending." },
        { title: "Invoices and receipts", body: "Snap a photo or send the PDF and date, amount and vendor get logged." },
        { title: "Reports and summaries", body: "A daily or weekly summary with the numbers you care about, no spreadsheets to open." },
        { title: "Scheduling and reminders", body: "Appointments confirm themselves and what arrives on other channels shows up in your calendar." },
        { title: "Documents", body: "Quotes, contracts or reports ready from your template and the data you already have." },
      ],
    },
    custom: {
      title: "Custom systems",
      body: "Development of systems adapted to the way you work. Some projects:",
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
    closing: { title: "Contact", cta: "Share my case" },
    offers: [
      { name: "AI advisory", description: "A review of tasks for AI use and a written plan." },
      { name: "Blockchain and tokenization", description: "Whether blockchain and tokenizing fit, what can be tokenized and what to sort out first." },
      { name: "Agents", description: "Helpers that do whole tasks with narrow permissions and your approval before anything goes out." },
      { name: "Automation", description: "Email, sheets, forms, calendars and WhatsApp connected so the repetitive work runs on its own." },
    ],
  },
};
