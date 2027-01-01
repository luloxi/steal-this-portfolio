/**
 * Milestones shown on Sobre mí (/sobre-mi, /en/about): talks, hackathons and projects,
 * as cards next to the experience. Facts come only from the event page, the project page or Luciano.
 * To add photos: drop optimized .webp files in public/talks/ and list them in `photos`
 * (one or two read best); the block lays them out on its own.
 */
export type TalkPhoto = { src: string; width: number; height: number; alt: { es: string; en: string } };

type TalkCopy = { before: string; link: string; after: string };

/** Marker on the card. Missing = talk, so SAMI keeps saying Charla / Talk. */
export type MilestoneKind = "talk" | "hackathon" | "project";

/**
 * image: the event's or project's own artwork (e.g. its logo), shown small next to the text.
 * url: https:// link (opens in a new tab) or an internal Spanish path like /proyectos/mochi (same tab, localized).
 * Layout keys (talk:N) point at the index in TALKS: append new items, never reorder.
 */
export type Talk = { url: string; date: string; kind?: MilestoneKind; es: TalkCopy; en: TalkCopy; image?: TalkPhoto; photos: readonly TalkPhoto[] };

export function isInternalUrl(url: string): boolean {
  return url.startsWith("/") && !url.startsWith("//");
}

const MONTHS = {
  es: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
} as const;

/** "2025-04-10" → "Abr 2025" / "Apr 2025", same style as experience periods. A bare year stays as is. */
export function formatTalkPeriod(date: string, locale: "es" | "en"): string {
  const m = /^(\d{4})-(\d{2})/.exec(date);
  if (!m) return date;
  const month = MONTHS[locale][Number(m[2]) - 1];
  return month ? `${month} ${m[1]}` : date;
}

export const TALKS: readonly Talk[] = [
  {
    url: "https://luma.com/4ehgix94",
    date: "2025-04-10",
    es: {
      before: "En abril de 2025 di la charla ",
      link: "«SAMI, una IA infiltrada entre humanos»",
      after: " en Aleph Hub, Buenos Aires, con una demo en vivo de un juego donde los jugadores tienen que descubrir quién es la IA infiltrada.",
    },
    en: {
      before: "In April 2025 I gave the talk ",
      link: "“SAMI, an AI hidden among humans”",
      after: " at Aleph Hub, Buenos Aires, with a live demo of a game where players have to figure out which of them is the AI.",
    },
    // SAMI logo, the cover art of the Luma event page.
    image: {
      src: "/talks/sami-transparent.v2.webp",
      width: 800,
      height: 800,
      alt: { es: "Logo de SAMI: una cara sonriente de dos ojos cuadrados en celeste", en: "SAMI logo: a smiling face with two square light blue eyes on a purple background" },
    },
    photos: [],
  },
  {
    url: "/proyectos/mochi",
    date: "2026",
    kind: "project",
    es: {
      before: "Con ",
      link: "Mochi",
      after: " experimenté construyendo agentes de IA en forma de mascotas digitales, con chat, cuerpos propios y un marketplace.",
    },
    en: {
      before: "With ",
      link: "Mochi",
      after: " I experimented with building AI agents shaped as digital pets, with chat, custom bodies and a marketplace of their own.",
    },
    image: {
      src: "/projects/mochi.png",
      width: 384,
      height: 384,
      alt: { es: "Mochi, el conejo blanco con capa de colores del proyecto", en: "Mochi, the project's white bunny with a colorful cape" },
    },
    photos: [],
  },
  {
    url: "/proyectos/punksociety",
    date: "2024-10",
    kind: "hackathon",
    es: {
      before: "En 2024 salí ",
      link: "3.er puesto con Punk Society",
      after: " en el hackathon de Avalanche Summit en Argentina. Lo hice solo, y es mi hackathon más exitoso.",
    },
    en: {
      before: "In 2024 I took ",
      link: "3rd place with Punk Society",
      after: " at the Avalanche Summit hackathon in Argentina. I built it solo, and it's my most successful hackathon.",
    },
    image: {
      src: "/projects/punksociety.svg",
      width: 128,
      height: 128,
      alt: { es: "Logo de Punk Society: la mano haciendo los cuernos del rock", en: "Punk Society logo: the hand making the rock horns sign" },
    },
    photos: [],
  },
  {
    url: "https://github.com/luloxi/Sportsbook",
    date: "2022",
    kind: "hackathon",
    es: {
      before: "En 2022 gané el ",
      link: "1.er puesto con Sportsbook",
      after: " en el hackathon de Think and Dev en Blockhouse, con una dapp de apuestas de fútbol.",
    },
    en: {
      before: "In 2022 I won ",
      link: "1st place with Sportsbook",
      after: " at the Think and Dev hackathon at Blockhouse, with a soccer betting dapp.",
    },
    image: {
      src: "/projects/sportsbook.png",
      width: 128,
      height: 128,
      alt: { es: "Pelota de fútbol", en: "Soccer ball" },
    },
    photos: [],
  },
  {
    url: "https://cename.com.ar",
    date: "2026-11-28",
    kind: "hackathon",
    es: {
      before: "Con mi cofundadora Katho (Katherine Fernanda) creamos ",
      link: "CENAME",
      after: " para certificar obras de arte en Stellar, y el 28/11/2026 salimos en segundo puesto en el hackathon Stellar Apex / Sin Coordenada, en Mendoza.",
    },
    en: {
      before: "My cofounder Katho (Katherine Fernanda) and I built ",
      link: "CENAME",
      after: " to certify artworks on Stellar, and on 28/11/2026 we took second place at the Stellar Apex / Sin Coordenada hackathon in Mendoza.",
    },
    image: {
      src: "/projects/cename-transparent.v2.webp",
      width: 512,
      height: 512,
      alt: { es: "Logo de CENAME", en: "CENAME logo" },
    },
    photos: [],
  },
];
