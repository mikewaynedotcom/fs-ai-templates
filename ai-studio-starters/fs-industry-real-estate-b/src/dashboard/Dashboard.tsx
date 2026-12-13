import { useEffect, useMemo, useState } from "react";
import { useLeads, type Lead } from "@/lib/leads";
import { BRAND } from "@/brand";
import { SAMPLE } from "./sample";
import "../site/theme.css";
import "./dashboard.css";

// EDIT: the stages a buyer moves through. Keys are stored in the database; labels are what staff see.
const STATUSES = [
  { key: "new", label: "Signed in" },
  { key: "listing_sent", label: "Listing sent" },
  { key: "showing_booked", label: "Showing booked" },
  { key: "talking_offers", label: "Talking offers" },
  { key: "closed", label: "Closed" },
  { key: "not_now", label: "Not now" },
] as const;
const OPEN_FOLLOW_UP = ["new", "listing_sent", "talking_offers"];

const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));
const statusLabel = (l: Lead) =>
  l.kind === "showing" && l.status === "new"
    ? "Showing requested"
    : (STATUSES.find((s) => s.key === l.status)?.label ?? l.status);
const kindLabel = (k: string) =>
  k === "open-house" ? "Open-house sign-in" : k === "showing" ? "Showing request" : k;

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function ago(iso: string) {
  const h = (Date.now() - new Date(iso).getTime()) / 3600_000;
  if (h < 1) return `${Math.max(1, Math.round(h * 60))} min ago`;
  if (h < 24) return `${Math.round(h)} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}
function shortDate(key: string) {
  const [y = 0, m = 1, d = 1] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
function followTag(l: Lead): { text: string; tone: "late" | "today" | "later" } | null {
  const f = l.follow_up_at?.slice(0, 10);
  if (!f) return null;
  const t = todayKey();
  if (f < t) return { text: `Overdue since ${shortDate(f)}`, tone: "late" };
  if (f === t) return { text: "Follow up today", tone: "today" };
  return { text: `Follow up ${shortDate(f)}`, tone: "later" };
}

/* ---------------- passcode ---------------- */
function Locked({ unlock }: { unlock: (c: string) => Promise<void> }) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  return (
    <div className="sk-dash sk-dash--locked">
      <form
        className="sk-lock"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          await unlock(code);
          setBusy(false);
          setTried(true);
        }}
      >
        <p className="sk-dash__eyebrow">{BRAND.name}</p>
        <h1>The route board</h1>
        <p className="sk-quiet">Enter the staff passcode to see sign-ins and showing requests.</p>
        <label htmlFor="pass">Staff passcode</label>
        <input
          id="pass"
          type="password"
          autoComplete="current-password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {tried && !busy && <p className="sk-dash__err">That passcode didn't match. Try again.</p>}
        <button className="sk-dbtn sk-dbtn--solid" type="submit" disabled={busy || !code}>
          {busy ? "Checking…" : "Open"}
        </button>
      </form>
    </div>
  );
}

/* ---------------- one row ---------------- */
function Row({
  l,
  onOpen,
  showListing,
}: {
  l: Lead;
  onOpen: (id: string) => void;
  showListing?: boolean;
}) {
  const d = l.details ?? {};
  const tag = followTag(l);
  const facts =
    l.kind === "showing"
      ? str(d["slot_label"])
      : [
          d["preapproved"] ? `Pre-approved: ${str(d["preapproved"])}` : "",
          str(d["timeline"]),
          str(d["agent"]) === "No" ? "No agent" : d["agent"] ? "Has an agent" : "",
        ]
          .filter(Boolean)
          .join(" · ");
  return (
    <li className="sk-stopline">
      <span className="sk-stopline__dot" aria-hidden="true" />
      <button type="button" className="sk-row" onClick={() => onOpen(l.id)}>
        <span className="sk-row__main">
          <span className="sk-row__name">{l.name}</span>
          <span className="sk-row__facts">{facts}</span>
          {showListing && <span className="sk-row__listing">{str(d["listing"])}</span>}
        </span>
        <span className="sk-row__side">
          <span className={`sk-status sk-status--${l.status}`}>{statusLabel(l)}</span>
          {tag ? (
            <span className={`sk-follow sk-follow--${tag.tone}`}>{tag.text}</span>
          ) : (
            <span className="sk-row__when">{ago(l.created_at)}</span>
          )}
        </span>
      </button>
    </li>
  );
}

/* ---------------- drawer ---------------- */
function Drawer({
  lead,
  onClose,
  update,
}: {
  lead: Lead;
  onClose: () => void;
  update: (id: string, p: Partial<Lead>) => Promise<void>;
}) {
  const [status, setStatus] = useState(lead.status);
  const [follow, setFollow] = useState(lead.follow_up_at?.slice(0, 10) ?? "");
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [saved, setSaved] = useState(false);
  const d = lead.details ?? {};

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function save() {
    await update(lead.id, { status, follow_up_at: follow || null, notes: notes.trim() || null });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  const answers: [string, string][] =
    lead.kind === "showing"
      ? [
          ["Requested time", str(d["slot_label"])],
          [
            "Booked from",
            str(d["booked_from"]) === "open-house"
              ? "The guest book, after signing in"
              : "The website",
          ],
          ["Listing agent", str(d["host_agent"])],
        ]
      : [
          ["Working with an agent", str(d["agent"])],
          ["Pre-approved", str(d["preapproved"])],
          ["Hoping to move", str(d["timeline"])],
          ["Hosted by", str(d["host_agent"])],
        ];

  const mailSubject = encodeURIComponent(
    lead.kind === "showing"
      ? `Your showing at ${str(d["listing"])}`
      : `Listing sheet: ${str(d["listing"])}`,
  );

  return (
    <div
      className="sk-drawer-wrap"
      role="presentation"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside className="sk-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-name">
        <div className="sk-drawer__top">
          <span className="sk-dash__eyebrow">{kindLabel(lead.kind)}</span>
          <button type="button" className="sk-x" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <h2 id="drawer-name" className="sk-drawer__name">
          {lead.name}
        </h2>
        <p className="sk-drawer__listing">{str(d["listing"])}</p>
        <p className="sk-quiet">
          Received{" "}
          {new Date(lead.created_at).toLocaleString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
          })}
        </p>

        <div className="sk-drawer__contact">
          {lead.email && (
            <a
              className="sk-dbtn sk-dbtn--line"
              href={`mailto:${lead.email}?subject=${mailSubject}`}
            >
              Email {lead.email}
            </a>
          )}
          {lead.phone && (
            <a className="sk-dbtn sk-dbtn--line" href={`tel:${lead.phone.replace(/[^\d+]/g, "")}`}>
              Call {lead.phone}
            </a>
          )}
        </div>

        <dl className="sk-answers">
          {answers.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v || "Not given"}</dd>
            </div>
          ))}
        </dl>

        <fieldset className="sk-stage">
          <legend>Stage</legend>
          <div className="sk-stage__row">
            {STATUSES.map((s) => (
              <label key={s.key} className={`sk-stage__opt ${status === s.key ? "is-on" : ""}`}>
                <input
                  type="radio"
                  name="stage"
                  value={s.key}
                  checked={status === s.key}
                  onChange={() => setStatus(s.key)}
                />
                {lead.kind === "showing" && s.key === "new" ? "Requested" : s.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sk-dfield">
          <label htmlFor="follow">Follow up on</label>
          <input
            id="follow"
            type="date"
            value={follow}
            onChange={(e) => setFollow(e.target.value)}
          />
        </div>
        <div className="sk-dfield">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What they asked about and what happens next."
          />
        </div>
        <div className="sk-drawer__save">
          <button type="button" className="sk-dbtn sk-dbtn--solid" onClick={save}>
            Save
          </button>
          <span className="sk-quiet" role="status">
            {saved ? "Saved." : ""}
          </span>
        </div>
      </aside>
    </div>
  );
}

/* ---------------- dashboard ---------------- */
export default function Dashboard() {
  const { leads, mode, locked, error, refresh, update, unlock, resetDemo } = useLeads(SAMPLE);
  const [tab, setTab] = useState<string>("todo");
  const [openId, setOpenId] = useState<string | null>(null);

  const signIns = useMemo(
    () =>
      leads
        .filter((l) => l.kind === "open-house")
        .sort((a, b) => b.created_at.localeCompare(a.created_at)),
    [leads],
  );

  // Big number: sign-ins at the most recent open house (same listing, within six hours of the latest sign-in).
  const latest = useMemo(() => {
    const top = signIns[0];
    if (!top) return null;
    const key = str(top.details?.["listing_slug"]) || str(top.details?.["listing"]);
    const t = new Date(top.created_at).getTime();
    const group = signIns.filter(
      (l) =>
        (str(l.details?.["listing_slug"]) || str(l.details?.["listing"])) === key &&
        t - new Date(l.created_at).getTime() < 6 * 3600_000,
    );
    return {
      count: group.length,
      listing: str(top.details?.["listing"]),
      when: new Date(top.created_at),
    };
  }, [signIns]);

  const showingsToConfirm = useMemo(
    () =>
      leads
        .filter((l) => l.kind === "showing" && l.status === "new")
        .sort((a, b) => str(a.details?.["slot"]).localeCompare(str(b.details?.["slot"]))),
    [leads],
  );

  const followUps = useMemo(() => {
    const open = signIns.filter((l) => OPEN_FOLLOW_UP.includes(l.status));
    const t = todayKey();
    const rank = (l: Lead) => {
      const f = l.follow_up_at?.slice(0, 10);
      if (f && f <= t) return 0;
      if (l.status === "new") return 1;
      return 2;
    };
    const groups = new Map<string, Lead[]>();
    for (const l of open) {
      const k = str(l.details?.["listing"]) || "Listing not given";
      groups.set(k, [...(groups.get(k) ?? []), l]);
    }
    return [...groups.entries()].map(([listing, rows]) => ({
      listing,
      rows: rows.sort((a, b) => rank(a) - rank(b)),
    }));
  }, [signIns]);

  const waitingForSheet = signIns.filter((l) => l.status === "new").length;
  const talking = leads.filter((l) => l.status === "talking_offers").length;
  const counts = useMemo(
    () =>
      Object.fromEntries(
        STATUSES.map((s) => [s.key, leads.filter((l) => l.status === s.key).length]),
      ),
    [leads],
  );
  const flat = useMemo(
    () =>
      (tab === "all" ? [...leads] : leads.filter((l) => l.status === tab)).sort((a, b) =>
        b.created_at.localeCompare(a.created_at),
      ),
    [leads, tab],
  );
  const openLead = leads.find((l) => l.id === openId) ?? null;

  if (locked) return <Locked unlock={unlock} />;

  return (
    <div className="sk-dash">
      <header className="sk-dhead">
        <div className="sk-dhead__brand">
          <span className="sk-dhead__mark">
            Stoop <span className="sk-amp">&amp;</span> Key
          </span>
          <span className="sk-dhead__board">Route board</span>
        </div>
        <div className="sk-dhead__tools">
          {mode === "demo" && (
            <>
              <span className="sk-sample">Sample data</span>
              <button type="button" className="sk-dlink" onClick={resetDemo}>
                Reset samples
              </button>
            </>
          )}
          <button type="button" className="sk-dlink" onClick={() => void refresh()}>
            Refresh
          </button>
          <a className="sk-dlink" href="/">
            View site
          </a>
        </div>
      </header>

      <main className="sk-dmain">
        {error && (
          <p className="sk-dash__err" role="alert">
            {error}
          </p>
        )}

        <section className="sk-big" aria-label="Latest open house">
          <span className="sk-big__lines" aria-hidden="true" />
          {mode === "loading" ? (
            <p className="sk-quiet">Loading…</p>
          ) : latest ? (
            <>
              <p className="sk-big__n">{latest.count}</p>
              <div className="sk-big__text">
                <p className="sk-dash__eyebrow">Latest open house</p>
                <p className="sk-big__label">
                  {latest.count === 1 ? "guest signed in" : "guests signed in"} at{" "}
                  {latest.listing || "the open house"}
                </p>
                <p className="sk-quiet">
                  {latest.when.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </>
          ) : (
            <div className="sk-big__text">
              <p className="sk-dash__eyebrow">Latest open house</p>
              <p className="sk-big__label">
                No sign-ins yet. Print a door card from the website's agent section to start.
              </p>
            </div>
          )}
        </section>

        <p className="sk-second">
          <span className="sk-second__item sk-second__item--brick">
            <strong>{showingsToConfirm.length}</strong>{" "}
            {showingsToConfirm.length === 1 ? "showing" : "showings"} to confirm
          </span>
          <span className="sk-second__item sk-second__item--navy">
            <strong>{waitingForSheet}</strong> waiting for the listing
          </span>
          <span className="sk-second__item sk-second__item--mustard">
            <strong>{talking}</strong> talking offers
          </span>
        </p>

        <nav className="sk-tabs" aria-label="Filter requests">
          {[
            {
              key: "todo",
              label: "To do",
              n: showingsToConfirm.length + followUps.reduce((s, g) => s + g.rows.length, 0),
            },
            ...STATUSES.map((s) => ({ key: s.key as string, label: s.label, n: counts[s.key] })),
            { key: "all", label: "All", n: leads.length },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              className={`sk-tab ${tab === t.key ? "is-on" : ""}`}
              aria-pressed={tab === t.key}
              onClick={() => setTab(t.key)}
            >
              {t.label} <span className="sk-tab__n">{t.n}</span>
            </button>
          ))}
        </nav>

        {tab === "todo" ? (
          <div className="sk-lists">
            <section className="sk-list sk-list--brick" aria-labelledby="h-show">
              <h2 id="h-show" className="sk-list__h">
                <span className="sk-list__dot" aria-hidden="true" />
                Showings to confirm
              </h2>
              {showingsToConfirm.length ? (
                <ul>
                  {showingsToConfirm.map((l) => (
                    <Row key={l.id} l={l} onOpen={setOpenId} showListing />
                  ))}
                </ul>
              ) : (
                <p className="sk-empty">
                  Nothing waiting. New requests from the website and the guest book land here.
                </p>
              )}
            </section>

            <section className="sk-list sk-list--navy" aria-labelledby="h-follow">
              <h2 id="h-follow" className="sk-list__h">
                <span className="sk-list__dot" aria-hidden="true" />
                Sign-ins to follow up
              </h2>
              {followUps.length ? (
                followUps.map((g) => (
                  <div key={g.listing} className="sk-group">
                    <h3 className="sk-group__h">
                      <span className="sk-group__name">{g.listing}</span>{" "}
                      <span className="sk-group__n">{g.rows.length}</span>
                    </h3>
                    <ul>
                      {g.rows.map((l) => (
                        <Row key={l.id} l={l} onOpen={setOpenId} />
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <p className="sk-empty">Everyone who signed in has heard from you.</p>
              )}
            </section>
          </div>
        ) : (
          <section className="sk-list sk-list--mustard" aria-label="Filtered requests">
            {flat.length ? (
              <ul>
                {flat.map((l) => (
                  <Row key={l.id} l={l} onOpen={setOpenId} showListing />
                ))}
              </ul>
            ) : (
              <p className="sk-empty">No requests at this stage.</p>
            )}
          </section>
        )}
      </main>

      {openLead && (
        <Drawer key={openLead.id} lead={openLead} onClose={() => setOpenId(null)} update={update} />
      )}
    </div>
  );
}
