import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { SAMPLE, dateIn } from "./sample";
import "@/site/theme.css";
import "./dashboard.css";

type View = "owners" | "tenants";
type Stage = { id: string; label: string };

// EDIT: pipeline stages. Owner stages are the sales pipeline; tenant stages are the repair queue.
const OWNER_STAGES: Stage[] = [
  { id: "new", label: "New" },
  { id: "walkthrough", label: "Walkthrough booked" },
  { id: "proposal_sent", label: "Proposal sent" },
  { id: "signed", label: "Signed" },
  { id: "lost", label: "Lost" },
];
const TENANT_STAGES: Stage[] = [
  { id: "open", label: "Open" },
  { id: "scheduled", label: "Scheduled" },
  { id: "done", label: "Done" },
];
const OWNER_CLOSED = new Set(["signed", "lost"]);

const DETAIL_LABELS: Record<string, string> = {
  buildingType: "Building",
  units: "Units",
  neighborhood: "Neighborhood",
  management: "Run today",
  headaches: "Main headaches",
  reachBy: "Best way to reach",
  address: "Address",
  unit: "Apartment",
  issue: "Problem",
  urgency: "Urgency",
  entryPermission: "Entry",
};

const isTenant = (l: Lead) => l.pipeline === "tenants";
const isOwner = (l: Lead) => !isTenant(l);
type Details = Partial<
  Record<"urgency" | "issue" | "address" | "unit" | "buildingType" | "units" | "neighborhood", unknown>
> &
  Record<string, unknown>;
const d = (l: Lead) => l.details as Details;
const str = (v: unknown) => (v == null ? "" : Array.isArray(v) ? v.join(", ") : String(v));
const isEmergency = (l: Lead) => str(d(l).urgency) === "Emergency";

function stageLabel(view: View, id: string) {
  return (view === "owners" ? OWNER_STAGES : TENANT_STAGES).find((s) => s.id === id)?.label ?? id;
}
function ago(iso: string) {
  const h = (Date.now() - new Date(iso).getTime()) / 3600_000;
  if (h < 1) return `${Math.max(1, Math.round(h * 60))}m ago`;
  if (h < 24) return `${Math.round(h)}h ago`;
  const days = Math.round(h / 24);
  return days < 14 ? `${days}d ago` : new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
/** Follow-up dates are stored as YYYY-MM-DD; compare as strings against today's local date. */
function followState(l: Lead): "overdue" | "today" | "later" | null {
  const f = l.follow_up_at?.slice(0, 10);
  if (!f) return null;
  const today = dateIn(0);
  return f < today ? "overdue" : f === today ? "today" : "later";
}
function followText(l: Lead) {
  const f = l.follow_up_at?.slice(0, 10);
  if (!f) return "";
  const s = followState(l);
  if (s === "overdue") return "Follow-up overdue";
  if (s === "today") return "Follow up today";
  if (f === dateIn(1)) return "Follow up tomorrow";
  const [y = 0, m = 1, day = 1] = f.split("-").map(Number);
  return `Follow up ${new Date(y, m - 1, day).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
}
function summary(l: Lead) {
  const x = d(l);
  if (isTenant(l)) return [str(x.issue), [str(x.address), x.unit ? `Apt ${str(x.unit)}` : ""].filter(Boolean).join(", ")].filter(Boolean).join(" · ");
  return [str(x.buildingType), x.units ? `${str(x.units)} ${Number(x.units) === 1 ? "unit" : "units"}` : "", str(x.neighborhood)]
    .filter(Boolean)
    .join(" · ");
}
function needsAction(l: Lead) {
  if (isTenant(l)) {
    if (l.status === "done") return false;
    return (l.status === "open" && isEmergency(l)) || followState(l) === "overdue" || followState(l) === "today";
  }
  if (OWNER_CLOSED.has(l.status)) return false;
  return l.status === "new" || followState(l) === "overdue" || followState(l) === "today";
}
const byUrgencyThenAge = (a: Lead, b: Lead) =>
  Number(isEmergency(b)) - Number(isEmergency(a)) || new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
const byActionOrder = (a: Lead, b: Lead) => {
  const rank = (l: Lead) => (isEmergency(l) && l.status === "open" ? 0 : followState(l) === "overdue" ? 1 : followState(l) === "today" ? 2 : 3);
  return rank(a) - rank(b) || new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
};

export default function Dashboard() {
  const { leads, mode, locked, error, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [view, setView] = useState<View>("owners");
  const [tab, setTab] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const owners = useMemo(() => leads.filter(isOwner), [leads]);
  const tenants = useMemo(() => leads.filter(isTenant), [leads]);
  const list = view === "owners" ? owners : tenants;
  const stages = view === "owners" ? OWNER_STAGES : TENANT_STAGES;
  const today = useMemo(() => list.filter(needsAction).sort(byActionOrder), [list]);
  const opened = leads.find((l) => l.id === openId) ?? null;

  useEffect(() => setTab("all"), [view]);

  if (mode === "loading") {
    return (
      <div className="dash-halsey dash-halsey--center">
        <p className="dh-quiet">Loading requests…</p>
      </div>
    );
  }
  if (locked) return <Passcode onUnlock={unlock} error={error} />;

  const tenantOpen = tenants.filter((l) => l.status !== "done");
  const ownerOpen = owners.filter((l) => !OWNER_CLOSED.has(l.status));

  return (
    <div className="dash-halsey">
      <div className="dh-cornice" aria-hidden="true" />
      <header className="dh-top">
        <div className="dh-brand">
          <span className="dh-brand__name">{BRAND.shortName}</span>
          <span className="dh-brand__sub">Office</span>
        </div>
        <div className="dh-switch" role="tablist" aria-label="Which list">
          <button type="button" role="tab" aria-selected={view === "owners"} className={view === "owners" ? "is-on" : ""} onClick={() => setView("owners")}>
            Owner pipeline <span className="dh-switch__count">{ownerOpen.length}</span>
          </button>
          <button type="button" role="tab" aria-selected={view === "tenants"} className={view === "tenants" ? "is-on" : ""} onClick={() => setView("tenants")}>
            Tenant requests <span className="dh-switch__count">{tenantOpen.length}</span>
          </button>
        </div>
        <div className="dh-mode">
          {mode === "demo" ? (
            <>
              <span className="dh-sample">Sample data</span>
              <button type="button" className="dh-textbtn" onClick={resetDemo}>
                Reset samples
              </button>
            </>
          ) : (
            <span className="dh-quiet">Live</span>
          )}
          <a className="dh-textbtn" href="/">
            Website
          </a>
        </div>
      </header>

      {error && (
        <p className="dh-error" role="alert">
          {error}
        </p>
      )}

      <main className="dh-main">
        {view === "owners" ? <OwnerHead owners={owners} /> : <TenantHead tenants={tenants} />}

        <section className="dh-today" aria-labelledby="today-title">
          <div className="dh-section-head">
            <h2 id="today-title">Needs action today</h2>
            <span className="dh-quiet">{today.length === 0 ? "Nothing waiting right now." : `${today.length} waiting`}</span>
          </div>
          {today.length > 0 && (
            <ul className="dh-rows">
              {today.map((l) => (
                <Row key={l.id} lead={l} view={view} onOpen={setOpenId} showStage />
              ))}
            </ul>
          )}
        </section>

        <section className="dh-board-wrap" aria-labelledby="board-title">
          <div className="dh-section-head">
            <h2 id="board-title">{view === "owners" ? "Pipeline" : "Repair queue"}</h2>
          </div>
          <div className="dh-tabs" role="tablist" aria-label="Filter by status">
            <TabBtn id="all" current={tab} onPick={setTab} label="All" count={list.length} />
            {stages.map((s) => (
              <TabBtn key={s.id} id={s.id} current={tab} onPick={setTab} label={s.label} count={list.filter((l) => l.status === s.id).length} />
            ))}
          </div>

          {tab === "all" ? (
            <div className={`dh-board dh-board--${view}`}>
              {(view === "owners"
                ? [
                    { key: "new", label: "New", ids: ["new"] },
                    { key: "walkthrough", label: "Walkthrough booked", ids: ["walkthrough"] },
                    { key: "proposal_sent", label: "Proposal sent", ids: ["proposal_sent"] },
                    { key: "closed", label: "Signed / Lost", ids: ["signed", "lost"] },
                  ]
                : TENANT_STAGES.map((s) => ({ key: s.id, label: s.label, ids: [s.id] }))
              ).map((col) => {
                const items = list.filter((l) => col.ids.includes(l.status)).sort(byUrgencyThenAge);
                return (
                  <div key={col.key} className="dh-col">
                    <h3 className="dh-col__title">
                      {col.label} <span>{items.length}</span>
                    </h3>
                    {items.length === 0 ? (
                      <p className="dh-empty">None right now.</p>
                    ) : (
                      <ul className="dh-rows dh-rows--compact">
                        {items.map((l) => (
                          <Row key={l.id} lead={l} view={view} onOpen={setOpenId} showStage={col.ids.length > 1} />
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            (() => {
              const items = list.filter((l) => l.status === tab).sort(byUrgencyThenAge);
              return items.length === 0 ? (
                <p className="dh-empty">Nothing marked {stageLabel(view, tab).toLowerCase()}.</p>
              ) : (
                <ul className="dh-rows">
                  {items.map((l) => (
                    <Row key={l.id} lead={l} view={view} onOpen={setOpenId} />
                  ))}
                </ul>
              );
            })()
          )}
        </section>
      </main>

      {opened && (
        <Drawer
          key={opened.id}
          lead={opened}
          onClose={() => setOpenId(null)}
          onSave={(patch) => update(opened.id, patch)}
        />
      )}
    </div>
  );
}

function OwnerHead({ owners }: { owners: Lead[] }) {
  const waiting = owners.filter((l) => l.status === "proposal_sent").length;
  const count = (s: string) => owners.filter((l) => l.status === s).length;
  return (
    <section className="dh-hero" aria-label="Owner pipeline summary">
      <p className="dh-hero__num">{waiting}</p>
      <div>
        <p className="dh-hero__label">{waiting === 1 ? "proposal is out, waiting on an answer" : "proposals are out, waiting on an answer"}</p>
        <p className="dh-hero__row">
          <span>{count("new")} new</span>
          <span>{count("walkthrough")} walkthrough booked</span>
          <span>{count("signed")} signed</span>
          <span>{count("lost")} lost</span>
        </p>
      </div>
    </section>
  );
}

function TenantHead({ tenants }: { tenants: Lead[] }) {
  const open = tenants.filter((l) => l.status !== "done");
  const emergencies = open.filter(isEmergency).length;
  return (
    <section className="dh-hero dh-hero--tenants" aria-label="Tenant requests summary">
      <p className="dh-hero__num">{open.length}</p>
      <div>
        <p className="dh-hero__label">{open.length === 1 ? "repair request still open" : "repair requests still open"}</p>
        <p className="dh-hero__row">
          <span className={emergencies ? "is-alert" : ""}>{emergencies} emergency</span>
          <span>{tenants.filter((l) => l.status === "scheduled").length} scheduled</span>
          <span>{tenants.filter((l) => l.status === "done").length} done</span>
        </p>
      </div>
    </section>
  );
}

function TabBtn({ id, current, onPick, label, count }: { id: string; current: string; onPick: (id: string) => void; label: string; count: number }) {
  return (
    <button type="button" role="tab" aria-selected={current === id} className={current === id ? "is-on" : ""} onClick={() => onPick(id)}>
      {label} <span>{count}</span>
    </button>
  );
}

function Row({ lead, view, onOpen, showStage = false }: { lead: Lead; view: View; onOpen: (id: string) => void; showStage?: boolean }) {
  const fs = followState(lead);
  const emergency = isEmergency(lead) && lead.status !== "done";
  return (
    <li>
      <button type="button" className={`dh-row${emergency ? " is-emergency" : ""}`} onClick={() => onOpen(lead.id)}>
        <span className="dh-row__main">
          <span className="dh-row__name">
            {emergency && <span className="dh-tag dh-tag--alert">Emergency</span>}
            {lead.name}
          </span>
          <span className="dh-row__summary">{summary(lead)}</span>
        </span>
        <span className="dh-row__meta">
          {showStage && <span className="dh-tag">{stageLabel(view, lead.status)}</span>}
          {fs && fs !== "later" ? (
            <span className={`dh-follow is-${fs}`}>{followText(lead)}</span>
          ) : fs === "later" ? (
            <span className="dh-follow">{followText(lead)}</span>
          ) : null}
          <span className="dh-row__age">{ago(lead.created_at)}</span>
        </span>
      </button>
    </li>
  );
}

function Drawer({ lead, onClose, onSave }: { lead: Lead; onClose: () => void; onSave: (p: { status: string; follow_up_at: string | null; notes: string | null }) => void }) {
  const view: View = isTenant(lead) ? "tenants" : "owners";
  const stages = view === "owners" ? OWNER_STAGES : TENANT_STAGES;
  const [status, setStatus] = useState(lead.status);
  const [follow, setFollow] = useState(lead.follow_up_at?.slice(0, 10) ?? "");
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const dirty = status !== lead.status || follow !== (lead.follow_up_at?.slice(0, 10) ?? "") || notes !== (lead.notes ?? "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSave({ status, follow_up_at: follow || null, notes: notes.trim() || null });
    setSaved(true);
  };

  const details = Object.entries(d(lead)).filter(([, v]) => str(v) !== "");

  return (
    <div className="dh-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="dh-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="dh-drawer__top">
          <p className="dh-drawer__kind">
            {view === "owners" ? "Management proposal request" : "Repair request"} · {ago(lead.created_at)}
          </p>
          <button type="button" className="dh-close" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <h2 id="drawer-title" className="dh-drawer__name" tabIndex={-1} ref={headRef}>
          {isEmergency(lead) && <span className="dh-tag dh-tag--alert">Emergency</span>}
          {lead.name}
        </h2>
        <p className="dh-drawer__contact">
          {lead.phone && <a href={`tel:${lead.phone.replace(/[^0-9+]/g, "")}`}>{lead.phone}</a>}
          {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
        </p>

        <dl className="dh-details">
          {details.map(([k, v]) => (
            <div key={k}>
              <dt>{DETAIL_LABELS[k] ?? k}</dt>
              <dd>{str(v)}</dd>
            </div>
          ))}
        </dl>

        {lead.message && (
          <div className="dh-message">
            <p className="dh-label">{view === "owners" ? "In their words" : "What's happening"}</p>
            <p>{lead.message}</p>
          </div>
        )}

        {lead.photos?.length > 0 && (
          <div className="dh-photos">
            <p className="dh-label">Photos</p>
            <div>
              {lead.photos.map((p, i) => (
                <a key={i} href={p} target="_blank" rel="noreferrer">
                  <img src={p} alt={`Photo ${i + 1} from ${lead.name}`} />
                </a>
              ))}
            </div>
          </div>
        )}

        <form className="dh-edit" onSubmit={submit}>
          <fieldset>
            <legend className="dh-label">Status</legend>
            <div className="dh-stages">
              {stages.map((s) => (
                <label key={s.id} className={status === s.id ? "is-on" : ""}>
                  <input
                    type="radio"
                    name="status"
                    value={s.id}
                    checked={status === s.id}
                    onChange={() => {
                      setStatus(s.id);
                      setSaved(false);
                    }}
                  />
                  {s.label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="dh-field">
            <label className="dh-label" htmlFor="dh-follow">
              Follow-up date
            </label>
            <div className="dh-follow-row">
              <input
                id="dh-follow"
                type="date"
                value={follow}
                onChange={(e) => {
                  setFollow(e.target.value);
                  setSaved(false);
                }}
              />
              {follow && (
                <button
                  type="button"
                  className="dh-textbtn"
                  onClick={() => {
                    setFollow("");
                    setSaved(false);
                  }}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="dh-field">
            <label className="dh-label" htmlFor="dh-notes">
              Notes
            </label>
            <textarea
              id="dh-notes"
              rows={5}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSaved(false);
              }}
              placeholder={view === "owners" ? "Walkthrough time, who you spoke with, what they're comparing." : "Who's going, parts needed, access notes."}
            />
          </div>
          <div className="dh-edit__actions">
            <span className="dh-quiet" role="status" aria-live="polite">
              {saved && !dirty ? "Saved" : ""}
            </span>
            <button type="submit" className="dh-btn" disabled={!dirty}>
              Save changes
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}

function Passcode({ onUnlock, error }: { onUnlock: (code: string) => Promise<void>; error: string | null }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [show, setShow] = useState(false);
  return (
    <div className="dash-halsey dash-halsey--center">
      <form
        className="dh-lock"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!code.trim()) return;
          setBusy(true);
          await onUnlock(code.trim());
          setBusy(false);
          setTried(true);
        }}
      >
        <div className="dh-cornice" aria-hidden="true" />
        <p className="dh-brand__name">{BRAND.shortName}</p>
        <h1 className="dh-lock__title">Office dashboard</h1>
        <p className="dh-quiet">Enter the staff passcode to see owner and tenant requests.</p>
        <label className="dh-label" htmlFor="dh-pass">
          Passcode
        </label>
        <div className="dh-pass">
          <input id="dh-pass" type={show ? "text" : "password"} autoComplete="current-password" value={code} onChange={(e) => setCode(e.target.value)} />
          <button type="button" className="dh-pass__eye" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide passcode" : "Show passcode"} aria-pressed={show}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {show && <path d="M4 4l16 16" />}
            </svg>
          </button>
        </div>
        {(tried || error) && <p className="dh-lock__error">{error ?? "That passcode didn't work. Try again."}</p>}
        <button type="submit" className="dh-btn" disabled={busy}>
          {busy ? "Checking…" : "Open dashboard"}
        </button>
      </form>
    </div>
  );
}
