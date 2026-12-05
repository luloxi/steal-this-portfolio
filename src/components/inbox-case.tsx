import type { Locale } from "@/i18n/types";
import { servicesCopy } from "@/content/services-copy";

/** Counts shown in the client inbox case. Same in both languages; formatting follows the locale. */
export const INBOX_CASE_COUNTS = {
  before: { inbox: 18593, spam: 23091 },
  after: { inbox: 23, spam: 24 },
} as const;

const LABEL_COLORS = {
  orange: "#f6ad55",
  blue: "#8ab4f8",
  red: "#f28b82",
  violet: "#c58af9",
  green: "#81c995",
} as const;

type LabelColor = keyof typeof LABEL_COLORS;

type LabelNode = {
  key: keyof (typeof servicesCopy)["es"]["inboxCase"]["labels"];
  count: number;
  color: LabelColor;
  children?: { key: keyof (typeof servicesCopy)["es"]["inboxCase"]["labels"]; count: number }[];
};

const LABEL_TREE: readonly LabelNode[] = [
  { key: "jobs", count: 56, color: "orange", children: [{ key: "action", count: 6 }] },
  { key: "news", count: 67, color: "blue", children: [{ key: "courses", count: 18 }, { key: "events", count: 47 }] },
  { key: "projects", count: 15, color: "red" },
  { key: "memories", count: 12, color: "violet" },
  { key: "paperwork", count: 3, color: "green", children: [{ key: "money", count: 9 }, { key: "health", count: 6 }, { key: "travel", count: 5 }] },
];

type FolderId = "inbox" | "sent" | "drafts" | "spam" | "trash" | "more";

export function formatInboxCount(n: number, locale: Locale): string {
  return n.toLocaleString(locale === "es" ? "es-AR" : "en-US");
}

function Icon({ name }: { name: FolderId | "pencil" | "tag" | "plus" | "chevron" }) {
  const common = {
    className: "ib-ico",
    viewBox: "0 0 20 20",
    width: 18,
    height: 18,
    "aria-hidden": true,
    focusable: false,
  } as const;
  switch (name) {
    case "pencil":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zm17.71-10.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
        </svg>
      );
    case "inbox":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M2.5 11.5 5 4.5h10l2.5 7v5.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-5.5z" />
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M2.5 11.5h4.2l1.1 2.2h4.4l1.1-2.2h4.2" />
        </svg>
      );
    case "sent":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M3 10.2 17.5 3.5 11 17.5l-1.6-5.3L3 10.2z" />
        </svg>
      );
    case "drafts":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M5.5 3.5h6.2L16.5 8.3V16.5a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1z" />
          <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M11.5 3.7V8.5h5" />
        </svg>
      );
    case "spam":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M10 3.2 16.8 6.2 18.2 13.2 13.8 18.2H6.2L1.8 13.2 3.2 6.2Z" />
          <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M10 7.2v4.2" />
          <circle fill="currentColor" cx="10" cy="13.7" r=".9" />
        </svg>
      );
    case "trash":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" d="M4.2 6.2h11.6M8 6.2V4.6h4v1.6M6.2 6.2 7 16.2h6l.8-10" />
        </svg>
      );
    case "more":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="m6 8 4 4 4-4" />
        </svg>
      );
    case "tag":
      return (
        <svg {...common}>
          <path fill="currentColor" d="M2.8 3.6h6.4l7.8 7.8-6.4 6.4-7.8-7.8V3.6zm3.2 4.2a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6z" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M10 5v10M5 10h10" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common} className="ib-ico ib-ico-tiny" width={12} height={12} viewBox="0 0 12 12">
          <path fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" d="m3 4.2 3 3 3-3" />
        </svg>
      );
    default: {
      const _exhaustive: never = name;
      return _exhaustive;
    }
  }
}

function FolderRow({
  id,
  label,
  count,
  active,
  loud,
}: {
  id: FolderId;
  label: string;
  count?: string;
  active?: boolean;
  loud?: boolean;
}) {
  return (
    <div className={`ib-row${active ? " is-active" : ""}${loud ? " is-loud" : ""}`} data-folder={id}>
      <Icon name={id} />
      <span className="ib-name">{label}</span>
      {count ? <span className="ib-count">{count}</span> : null}
    </div>
  );
}

function MailPane({
  mode,
  locale,
}: {
  mode: "before" | "after";
  locale: Locale;
}) {
  const c = servicesCopy[locale].inboxCase;
  const counts = INBOX_CASE_COUNTS[mode];
  const inbox = formatInboxCount(counts.inbox, locale);
  const spam = formatInboxCount(counts.spam, locale);
  let delay = 0;
  return (
    <div className={`ib-pane ib-pane-${mode}`}>
      <p className="ib-caption">{mode === "before" ? c.before : c.after}</p>
      <div className="ib-app" data-mode={mode}>
        <div className="ib-compose">
          <Icon name="pencil" />
          <span>{c.compose}</span>
        </div>
        <div className="ib-folders">
          <FolderRow id="inbox" label={c.inbox} count={inbox} active loud={mode === "before"} />
          <FolderRow id="sent" label={c.sent} />
          <FolderRow id="drafts" label={c.drafts} />
          <FolderRow id="spam" label={c.spam} count={spam} loud={mode === "before"} />
          <FolderRow id="trash" label={c.trash} />
          <FolderRow id="more" label={c.more} />
        </div>
        {mode === "after" ? (
          <div className="ib-labs">
            <div className="ib-labs-head">
              <span>{c.labelsTitle}</span>
              <span className="ib-plus" aria-hidden>
                <Icon name="plus" />
              </span>
            </div>
            {LABEL_TREE.map((node) => {
              const color = LABEL_COLORS[node.color];
              const items = [node, ...(node.children ?? [])];
              return items.map((item, i) => {
                const n = delay;
                delay += 1;
                const child = i > 0;
                return (
                  <div
                    key={item.key}
                    className={`ib-lab${child ? " is-child" : ""}`}
                    style={{ color, ["--i" as string]: String(n) }}
                  >
                    {!child && node.children ? <Icon name="chevron" /> : <span className="ib-lab-gap" aria-hidden />}
                    <Icon name="tag" />
                    <span className="ib-name">{c.labels[item.key]}</span>
                    <span className="ib-count">{item.count}</span>
                  </div>
                );
              });
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Client-case before/after: a crowded inbox next to the same inbox once it is filed into labels. */
export function InboxCase({ locale }: { locale: Locale }) {
  const c = servicesCopy[locale].inboxCase;
  return (
    <figure className="ib" id="caso-bandeja" data-testid="inbox-case">
      <figcaption className="ib-intro">
        <p className="ib-kicker">{c.kicker}</p>
        <p className="ib-lead">{c.lead}</p>
      </figcaption>
      <div className="ib-panes">
        <MailPane mode="before" locale={locale} />
        <MailPane mode="after" locale={locale} />
      </div>
    </figure>
  );
}
