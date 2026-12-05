import type { CSSProperties } from "react";
import type { ServiceId } from "@/content/home-copy";

const d = (n: number) => ({ ["--d" as string]: n }) as CSSProperties;

type NotebookRow = { q: string; a: string; state: "ok" | "maybe" | "run" };

/**
 * Hero figure: a page of the test notebook. Questions he researches, each with its answer.
 * Plain HTML, readable without JS; the rows fade in once on load (service-art.css).
 */
export function ResearchNotebook({ title, open, rows, label }: { title: string; open: string; rows: NotebookRow[]; label: string }) {
  return (
    <figure className="nb" aria-label={label}>
      <figcaption className="nb-head">
        <span className="nb-title">{title}</span>
        <span className="nb-open"><i aria-hidden />{open}</span>
      </figcaption>
      <ol className="nb-rows">
        {rows.map((r, i) => (
          <li key={i} className={`nb-row is-${r.state}`} style={d(i)}>
            <span className="nb-tag" aria-hidden>H{i + 1}</span>
            <span className="nb-q">{r.q}</span>
            <span className="nb-a"><i className="nb-mark" aria-hidden />{r.a}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/**
 * One small animated motif per service, in plain SVG + CSS (no images, no JS):
 * a compass that settles (advice), blocks linked by a chain with a coin that splits (blockchain, tokenization),
 * a dot that walks a route and stops at a checkpoint for your OK (agents), and dominoes that tip one after another (automation).
 * Decorative: aria-hidden. Under prefers-reduced-motion each one is a still drawing.
 */
export function ServiceArt({ id }: { id: ServiceId }) {
  switch (id) {
    case "asesoria-ia":
      return (
        <svg className="sa sa-ia" viewBox="0 0 160 110" aria-hidden focusable="false">
          <circle className="sa-line" cx="80" cy="57" r="38" />
          <circle className="sa-line sa-faint" cx="80" cy="57" r="30" />
          <path className="sa-line" d="M80 15v6M80 93v6M38 57h-6M128 57h-6" />
          <circle className="sa-target" cx="80" cy="8" r="3.2" />
          <g className="sa-needle">
            <path className="sa-fill-acc" d="M80 24l6.5 33H73.5z" />
            <path className="sa-fill-ink" d="M80 90l6.5-33H73.5z" />
          </g>
          <circle className="sa-hub" cx="80" cy="57" r="4" />
        </svg>
      );
    case "blockchain-tokenizacion":
      return (
        <svg className="sa sa-chain" viewBox="0 0 160 110" aria-hidden focusable="false">
          <path className="sa-line" d="M46 30h16M98 30h16" />
          <circle className="sa-pulse" r="3" cx="46" cy="30" />
          {[8, 62, 116].map((x, i) => (
            <g key={x} className="sa-block" style={d(i)}>
              <rect className="sa-box" x={x} y="14" width="36" height="32" rx="6" />
              <path className="sa-line sa-faint" d={`M${x + 8} 25h20M${x + 8} 31h14M${x + 8} 37h18`} />
            </g>
          ))}
          <g className="sa-coin" transform="translate(80 80)">
            <circle className="sa-line sa-faint" r="19" />
            <path className="sa-q sa-q1" d="M0 0h-17a17 17 0 0 1 17-17z" />
            <path className="sa-q sa-q2" d="M0 0v-17a17 17 0 0 1 17 17z" />
            <path className="sa-q sa-q3" d="M0 0h17a17 17 0 0 1-17 17z" />
            <path className="sa-q sa-q4" d="M0 0v17a17 17 0 0 1-17-17z" />
          </g>
        </svg>
      );
    case "agentes":
      return (
        <svg className="sa sa-agent" viewBox="0 0 160 110" aria-hidden focusable="false">
          <path className="sa-line sa-dash" d="M20 80C42 80 54 48 80 48s38 32 60 32" />
          <rect className="sa-box" x="4" y="71" width="26" height="18" rx="4" />
          <path className="sa-line sa-faint" d="M10 77h14M10 83h9" />
          <circle className="sa-ring-ok" cx="80" cy="48" r="10" />
          <path className="sa-check" d="M75 48l4 4 7-8" />
          <circle className="sa-box" cx="142" cy="80" r="9" />
          <path className="sa-line sa-faint" d="M138 80l3 3 5-6" />
          <circle className="sa-dot" r="5" />
        </svg>
      );
    case "automatizacion":
      return (
        <svg className="sa sa-auto" viewBox="0 0 160 110" aria-hidden focusable="false">
          <path className="sa-line" d="M8 92h144" />
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} className={i === 0 ? "sa-dom sa-dom-first" : "sa-dom"} style={d(i)} x={14 + i * 17} y="56" width="8" height="36" rx="2" />
          ))}
        </svg>
      );
  }
}
