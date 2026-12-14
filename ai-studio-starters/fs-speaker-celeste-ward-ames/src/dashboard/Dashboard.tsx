import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { SAMPLE } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

// EDIT: the stages a booking inquiry moves through. Keys are stored in the database.
export const STATUSES = [
  { key: "new", label: "New inquiry" },
  { key: "call_booked", label: "Call booked" },
  { key: "proposal_sent", label: "Proposal sent" },
  { key: "following_up", label: "Following up" },
  { key: "confirmed", label: "Confirmed" },
  { key: "declined", label: "Declined" },
] as const;
const LABEL: Record<string, string> = Object.fromEntries(STATUSES.map((s) => [s.key, s.label]));
// EDIT: the material swatch that marks each status (textures live in src/site/theme.css).
const STATUS_COLOR: Record<string, string> = {
  new: "#A88A55",
  call_booked: "#5A1A1F",
  proposal_sent: "#8C5A3C",
  following_up: "#6E6259",
  confirmed: "#2F4A3A",
  declined: "#B9AFA3",
};
function Marker({ status, className }: { status: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: "inline-block",
        width: 10,
        height: 10,
        borderRadius: 0,
        background: STATUS_COLOR[status] ?? "#B9AFA3",
        transform: "rotate(45deg)",
        flex: "none",
      }}
    />
  );
}
const WAITING = new Set(["proposal_sent", "following_up"]);
const TO_PRICE = new Set(["new", "call_booked"]);

const DAY = 86_400_000;
const str = (v: unknown) => (typeof v === "string" ? v : "");
const quoteSentAt = (l: Lead) => str(l.details["quote_sent_at"]) || l.created_at;
const daysSince = (iso: string) =>
  Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / DAY));
const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
function ago(iso: string) {
  const h = Math.floor((Date.now() - new Date(iso).getTime()) / 3_600_000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}
function followState(iso?: string | null): "none" | "due" | "later" {
  if (!iso) return "none";
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return new Date(iso).getTime() <= end.getTime() ? "due" : "later";
}

type Tab = "action" | "all" | (typeof STATUSES)[number]["key"];

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [tab, setTab] = useState<Tab>("action");
  const [openId, setOpenId] = useState<string | null>(null);

  const waiting = useMemo(
    () =>
      leads
        .filter((l) => WAITING.has(l.status))
        .sort((a, b) => daysSince(quoteSentAt(b)) - daysSince(quoteSentAt(a))),
    [leads],
  );
  const toPrice = useMemo(
    () =>
      leads
        .filter((l) => TO_PRICE.has(l.status))
        .sort((a, b) => a.created_at.localeCompare(b.created_at)),
    [leads],
  );
  const count = (k: string) => leads.filter((l) => l.status === k).length;
  const open = leads.find((l) => l.id === openId) ?? null;

  if (mode === "loading") {
    return (
      <div className="dash-mf">
        <p className="d-loading">Loading inquiries...</p>
      </div>
    );
  }
  if (locked) return <Locked onUnlock={unlock} error={error} />;

  const listed =
    tab === "all"
      ? [...leads].sort((a, b) => b.created_at.localeCompare(a.created_at))
      : tab === "action"
        ? []
        : leads
            .filter((l) => l.status === tab)
            .sort((a, b) => b.created_at.localeCompare(a.created_at));

  const oldest = waiting[0] ? daysSince(quoteSentAt(waiting[0])) : 0;

  return (
    <div className="dash-mf">
      <header className="d-top">
        <div className="d-brand">
          <span className="d-name">{BRAND.name}</span>
          <span className="d-sub">Follow-up board</span>
        </div>
        <div className="d-top-right">
          {mode === "demo" && (
            <>
              <span className="d-sample">Sample data</span>
              <button type="button" className="d-link" onClick={resetDemo}>
                Reset samples
              </button>
            </>
          )}
          <a className="d-link" href="/">
            View site
          </a>
        </div>
      </header>

      <main className="d-main">
        {error && (
          <p className="d-error" role="alert">
            {error}
          </p>
        )}

        <section className="d-hero" aria-label="Summary">
          <div className="d-big">
            <span className="d-big-n">{waiting.length}</span>
            <span className="d-big-label">
              quotes waiting on
              <br />a follow-up
            </span>
          </div>
          <p className="d-big-note">
            {waiting.length
              ? `The oldest went out ${oldest} ${oldest === 1 ? "day" : "days"} ago. Start at the top of the list.`
              : "Every proposal has an answer."}
          </p>
          <dl className="d-quiet">
            <div>
              <dt>New inquiries to answer</dt>
              <dd>{count("new")}</dd>
            </div>
            <div>
              <dt>Calls booked</dt>
              <dd>{count("call_booked")}</dd>
            </div>
            <div>
              <dt>Confirmed</dt>
              <dd>{count("confirmed")}</dd>
            </div>
          </dl>
        </section>

        <nav className="d-tabs" aria-label="Filter inquiries">
          {(
            [
              ["action", "Needs action"],
              ...STATUSES.map((s) => [s.key, s.label]),
              ["all", "All"],
            ] as [Tab, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={`d-tab ${tab === k ? "is-on" : ""}`}
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
            >
              {label}
              <span className="d-tab-n">
                {k === "action"
                  ? waiting.length + toPrice.length
                  : k === "all"
                    ? leads.length
                    : count(k)}
              </span>
            </button>
          ))}
        </nav>

        {tab === "action" ? (
          <>
            <ListSection
              title="Quotes that still need a follow-up"
              hint="Oldest quote first"
              rows={waiting}
              empty="No quotes are waiting. Anything you mark Quote sent shows up here."
              onOpen={setOpenId}
              variant="quote"
            />
            <ListSection
              title="New inquiries to answer"
              hint="Oldest inquiry first"
              rows={toPrice}
              empty="No new inquiries right now."
              onOpen={setOpenId}
              variant="new"
            />
          </>
        ) : (
          <ListSection
            title={tab === "all" ? "All inquiries" : (LABEL[tab] ?? "Inquiries")}
            hint="Newest first"
            rows={listed}
            empty="Nothing here yet."
            onOpen={setOpenId}
            variant={tab === "proposal_sent" || tab === "following_up" ? "quote" : "new"}
          />
        )}
      </main>

      {open && (
        <Drawer
          lead={open}
          onClose={() => setOpenId(null)}
          onSave={(patch) => update(open.id, patch)}
        />
      )}
    </div>
  );
}

function ListSection({
  title,
  hint,
  rows,
  empty,
  onOpen,
  variant,
}: {
  title: string;
  hint: string;
  rows: Lead[];
  empty: string;
  onOpen: (id: string) => void;
  variant: "quote" | "new";
}) {
  return (
    <section className="d-list" aria-label={title}>
      <div className="d-list-head">
        <h2>{title}</h2>
        <span>{hint}</span>
      </div>
      {rows.length === 0 ? (
        <p className="d-empty">{empty}</p>
      ) : (
        <ul>
          {rows.map((l) => {
            const fs = followState(l.follow_up_at);
            const days = variant === "quote" ? daysSince(quoteSentAt(l)) : null;
            return (
              <li key={l.id}>
                <button type="button" className="d-row" onClick={() => onOpen(l.id)}>
                  <span className="d-row-lead">
                    {days !== null ? (
                      <span className={`d-days ${days >= 7 ? "is-old" : ""}`}>
                        <b>{days}</b>
                        <small>{days === 1 ? "day" : "days"}</small>
                      </span>
                    ) : (
                      <span className="d-when">{ago(l.created_at)}</span>
                    )}
                  </span>
                  <span className="d-row-main">
                    <span className="d-row-name">{l.name}</span>
                    <span className="d-row-meta">
                      {str(l.details["project"]) || "Project"}
                      {str(l.details["address"]) && ` · ${str(l.details["address"])}`}
                      {str(l.details["quote_amount"]) && ` · ${str(l.details["quote_amount"])}`}
                    </span>
                  </span>
                  <span className="d-row-side">
                    <span className={`d-status st-${l.status}`}>
                      <Marker status={l.status} className="d-status-sw" />
                      {LABEL[l.status] ?? l.status}
                    </span>
                    <span className={`d-follow f-${fs}`}>
                      {fs === "none"
                        ? "No follow-up set"
                        : `${fs === "due" ? "Due" : "Follow up"} ${shortDate(l.follow_up_at!)}`}
                    </span>
                  </span>
                  <span className="d-row-photos" aria-label={`${l.photos.length} photos`}>
                    {l.photos.slice(0, 2).map((p, i) => (
                      <img key={i} src={p} alt="" />
                    ))}
                    {l.photos.length === 0 && <span className="d-nophoto">No photos</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Drawer({
  lead,
  onClose,
  onSave,
}: {
  lead: Lead;
  onClose: () => void;
  onSave: (patch: {
    status: string;
    follow_up_at: string | null;
    notes: string | null;
  }) => Promise<void>;
}) {
  const [status, setStatus] = useState(lead.status);
  const [date, setDate] = useState(lead.follow_up_at ? toInputDate(lead.follow_up_at) : "");
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [big, setBig] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);

  async function save(e: FormEvent) {
    e.preventDefault();
    await onSave({
      status,
      follow_up_at: date ? new Date(`${date}T09:00:00`).toISOString() : null,
      notes: notes.trim() || null,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  const d = lead.details;
  const rows: [string, string][] = [
    ["Event", str(d["event_name"])],
    ["Organization", str(d["organization"])],
    ["Event date", str(d["event_date"])],
    ["City or virtual", str(d["location"])],
    ["Audience size", str(d["audience_size"])],
    ["Format", str(d["format"])],
    ["Budget range", str(d["budget"])],
    ["Proposal sent", d["quote_sent_at"] ? shortDate(str(d["quote_sent_at"])) : ""],
    ["Received", shortDate(lead.created_at)],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <div className="d-scrim" onClick={onClose}>
      <aside
        className="d-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="d-drawer-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-drawer-head">
          <div>
            <p className="d-drawer-kicker">{str(d["project"]) || "Request"}</p>
            <h2 id="d-drawer-title">{lead.name}</h2>
          </div>
          <button type="button" className="d-close" onClick={onClose} autoFocus>
            Close
          </button>
        </div>

        <div className="d-contact">
          {lead.phone && <a href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>{lead.phone}</a>}
          {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
        </div>

        {lead.photos.length > 0 ? (
          <div className="d-photos">
            <img
              className="d-photo-big"
              src={lead.photos[big] ?? lead.photos[0]}
              alt={`Job photo ${big + 1} from ${lead.name}`}
            />
            {lead.photos.length > 1 && (
              <div className="d-photo-thumbs">
                {lead.photos.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    className={i === big ? "is-on" : ""}
                    onClick={() => setBig(i)}
                    aria-label={`Show photo ${i + 1}`}
                  >
                    <img src={p} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <p className="d-nophotos">No files were sent with this inquiry.</p>
        )}

        <div className="d-scope">
          <h3>Scope, in their words</h3>
          <p>{str(d["scope"]) || lead.message || "No description given."}</p>
        </div>

        <dl className="d-facts">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <form className="d-form" onSubmit={save}>
          <fieldset>
            <legend>Status</legend>
            <div className="d-seg">
              {STATUSES.map((s) => (
                <label key={s.key} className={status === s.key ? "is-on" : ""}>
                  <input
                    type="radio"
                    name="status"
                    value={s.key}
                    checked={status === s.key}
                    onChange={() => setStatus(s.key)}
                  />
                  <Marker status={s.key} className="d-status-sw" />
                  {s.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="d-field">
            <label htmlFor="d-date">Follow-up date</label>
            <div className="d-date-row">
              <input
                id="d-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              {[2, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  className="d-chip"
                  onClick={() => setDate(toInputDate(new Date(Date.now() + n * DAY).toISOString()))}
                >
                  In {n} days
                </button>
              ))}
              {date && (
                <button type="button" className="d-chip" onClick={() => setDate("")}>
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="d-field">
            <label htmlFor="d-notes">Notes</label>
            <textarea
              id="d-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Calls, what they asked, what you promised."
            />
          </div>
          <div className="d-save-row">
            <button type="submit" className="d-save">
              Save changes
            </button>
            <span className="d-saved" aria-live="polite">
              {saved ? "Saved" : ""}
            </span>
          </div>
        </form>
      </aside>
    </div>
  );
}

function toInputDate(iso: string) {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function Locked({
  onUnlock,
  error,
}: {
  onUnlock: (code: string) => Promise<void>;
  error: string | null;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [show, setShow] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    await onUnlock(code.trim());
    setBusy(false);
    setTried(true);
  }
  return (
    <div className="dash-mf d-lock-wrap">
      <form className="d-lock" onSubmit={submit}>
        <p className="d-sub">{BRAND.name}</p>
        <h1>Follow-up board</h1>
        <p className="d-lock-help">Enter the staff passcode to see booking inquiries.</p>
        <label htmlFor="d-pass">Staff passcode</label>
        <div className="d-pass-row">
          <input
            id="d-pass"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button
            type="button"
            className="d-eye"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide passcode" : "Show passcode"}
            aria-pressed={show}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {show && <path d="M4 4l16 16" />}
            </svg>
          </button>
        </div>
        <p className="d-lock-err" role="alert">
          {tried && !busy ? error || "That passcode didn't work. Try again." : ""}
        </p>
        <button type="submit" className="d-save" disabled={busy}>
          {busy ? "Checking..." : "Open the board"}
        </button>
      </form>
    </div>
  );
}
