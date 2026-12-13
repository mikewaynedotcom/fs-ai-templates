import { useState } from "react";
import { submitLead } from "@/lib/leads";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import FloorPlan from "./FloorPlan";
import ShowingPicker from "./ShowingPicker";
import type { Listing } from "./listings";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Answers = {
  name: string;
  email: string;
  phone: string;
  withAgent: "" | "No" | "Yes";
  agentName: string;
  preapproved: "" | "Yes" | "Not yet" | "Paying cash";
  timeline: "" | "Within 3 months" | "3 to 6 months" | "6 months or more" | "Just looking for now";
};
const BLANK: Answers = { name: "", email: "", phone: "", withAgent: "", agentName: "", preapproved: "", timeline: "" };

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  error,
}: {
  legend: string;
  name: string;
  options: T[];
  value: string;
  onChange: (v: T) => void;
  error?: string | undefined;
}) {
  return (
    <fieldset className="lv-choice">
      <legend>{legend}</legend>
      <div className="lv-choice__row">
        {options.map((o) => (
          <label key={o} className={`lv-chip lv-chip--lg ${value === o ? "is-on" : ""}`}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
      {error && <p className="lv-error">{error}</p>}
    </fieldset>
  );
}

/** The open-house guest book: /?openhouse=<slug>. Built for a tablet by the door or a phone after a QR scan. */
export default function GuestBook({ listing, onExit }: { listing: Listing; onExit: () => void }) {
  const [a, setA] = useState<Answers>(BLANK);
  const [errors, setErrors] = useState<Partial<Record<keyof Answers, string>>>({});
  const [state, setState] = useState<"form" | "sending" | "done">("form");
  const [problem, setProblem] = useState<string | null>(null);
  const [visit, setVisit] = useState(0); // bumps for each new guest so the showing picker resets

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => setA((cur) => ({ ...cur, [k]: v }));

  async function sign(e: React.FormEvent) {
    e.preventDefault();
    const err: Partial<Record<keyof Answers, string>> = {};
    if (!a.name.trim()) err.name = "Please add your name.";
    if (!EMAIL.test(a.email.trim())) err.email = "We'll send the listing sheet here, so we need a working email.";
    if (!a.withAgent) err.withAgent = "Choose one.";
    if (!a.preapproved) err.preapproved = "Choose one.";
    if (!a.timeline) err.timeline = "Choose one.";
    setErrors(err);
    if (Object.keys(err).length) {
      const first = Object.keys(err)[0];
      document.getElementById(`gb-${first}`)?.focus();
      return;
    }
    setState("sending");
    setProblem(null);
    try {
      await submitLead({
        kind: "open-house",
        name: a.name.trim(),
        email: a.email.trim(),
        ...(a.phone.trim() ? { phone: a.phone.trim() } : {}),
        details: {
          listing: `${listing.title}, ${listing.neighborhood}`,
          listing_slug: listing.slug,
          agent: a.withAgent === "Yes" ? (a.agentName.trim() ? `Yes: ${a.agentName.trim()}` : "Yes") : "No",
          preapproved: a.preapproved,
          timeline: a.timeline,
          host_agent: listing.agent,
        },
        source: "open house",
      });
      setState("done");
      window.scrollTo({ top: 0 });
    } catch (er) {
      setState("form");
      setProblem(er instanceof Error ? er.message : "That didn't save. Please try once more.");
    }
  }

  function nextGuest() {
    setA(BLANK);
    setErrors({});
    setState("form");
    setVisit((v) => v + 1);
    window.scrollTo({ top: 0 });
  }

  const first = a.name.trim().split(/\s+/)[0];

  return (
    <div className="lv-book">
      <header className="lv-book__top">
        <span className="lv-wordmark lv-wordmark--sm">{BRAND.name}</span>
        <span className="lv-smallcaps">Open house · {listing.openHouse}</span>
      </header>

      <div className="lv-book__spread">
        {/* Left page: the listing */}
        <section className="lv-book__page lv-book__page--listing" aria-label="The listing">
          {listing.photo ? (
            <figure className="lv-framed lv-book__photo">
              <Photo name={listing.photo.name} alt={listing.photo.alt} />
            </figure>
          ) : (
            <div className="lv-book__plan">
              <FloorPlan plan={listing.plan} title={listing.title} />
            </div>
          )}
          <p className="lv-smallcaps lv-book__hood">{listing.neighborhood}</p>
          <h1 className="lv-book__title">{listing.title}</h1>
          <p className="lv-book__address">{listing.address}</p>
          <dl className="lv-specs lv-specs--compact">
            <div>
              <dt>Beds</dt>
              <dd>{listing.beds}</dd>
            </div>
            <div>
              <dt>Baths</dt>
              <dd>{listing.baths}</dd>
            </div>
            <div>
              <dt>Sq ft, approx.</dt>
              <dd>{listing.sqft}</dd>
            </div>
            <div>
              <dt>Asking</dt>
              <dd>{listing.price}</dd>
            </div>
          </dl>
          <p className="lv-book__host">Hosted today by {listing.agent}</p>
        </section>

        {/* Right page: the guest book or the thank-you */}
        <section className="lv-book__page lv-book__page--form" aria-live="polite">
          {state !== "done" ? (
            <form onSubmit={sign} noValidate>
              <p className="lv-smallcaps lv-brass">Guest book</p>
              <h2 className="lv-book__h">Welcome in. Please sign the book.</h2>
              <p className="lv-book__lede">We'll email you the full listing sheet, floor plan and disclosures included, later today.</p>

              <div className="lv-field">
                <label htmlFor="gb-name">Your name</label>
                <input id="gb-name" autoComplete="name" value={a.name} onChange={(e) => set("name", e.target.value)} aria-invalid={Boolean(errors.name)} />
                {errors.name && <p className="lv-error">{errors.name}</p>}
              </div>
              <div className="lv-field">
                <label htmlFor="gb-email">Email</label>
                <input
                  id="gb-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={a.email}
                  onChange={(e) => set("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="lv-error">{errors.email}</p>}
              </div>
              <div className="lv-field">
                <label htmlFor="gb-phone">
                  Mobile <span className="lv-optional">optional</span>
                </label>
                <input id="gb-phone" type="tel" inputMode="tel" autoComplete="tel" value={a.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>

              <div id="gb-withAgent" tabIndex={-1}>
                <Choice legend="Are you working with an agent?" name="gb-agent" options={["No", "Yes"]} value={a.withAgent} onChange={(v) => set("withAgent", v)} error={errors.withAgent} />
              </div>
              {a.withAgent === "Yes" && (
                <div className="lv-field lv-field--indent">
                  <label htmlFor="gb-agentName">
                    Their name <span className="lv-optional">optional</span>
                  </label>
                  <input id="gb-agentName" value={a.agentName} onChange={(e) => set("agentName", e.target.value)} />
                </div>
              )}
              <div id="gb-preapproved" tabIndex={-1}>
                <Choice
                  legend="Are you pre-approved for a mortgage?"
                  name="gb-pre"
                  options={["Yes", "Not yet", "Paying cash"]}
                  value={a.preapproved}
                  onChange={(v) => set("preapproved", v)}
                  error={errors.preapproved}
                />
              </div>
              <div id="gb-timeline" tabIndex={-1}>
                <Choice
                  legend="When are you hoping to move?"
                  name="gb-time"
                  options={["Within 3 months", "3 to 6 months", "6 months or more", "Just looking for now"]}
                  value={a.timeline}
                  onChange={(v) => set("timeline", v)}
                  error={errors.timeline}
                />
              </div>

              {problem && (
                <p className="lv-error" role="alert">
                  {problem}
                </p>
              )}
              <button type="submit" className="lv-btn lv-btn--solid lv-btn--wide" disabled={state === "sending"}>
                {state === "sending" ? "Signing…" : "Sign the guest book"}
              </button>
              <p className="lv-hint">We only use this to send you the listing and follow up about this home. No mailing lists.</p>
            </form>
          ) : (
            <div className="lv-thanks">
              <p className="lv-smallcaps lv-brass">Signed, with thanks</p>
              <h2 className="lv-book__h">Thank you{first ? `, ${first}` : ""}. The listing sheet is on its way.</h2>
              <p className="lv-book__lede">
                {listing.agent} will send it to {a.email.trim() || "your inbox"} today. Here are the main details while you look around.
              </p>
              <div className="lv-thanks__plan">
                <FloorPlan plan={listing.plan} title={listing.title} />
                <p className="lv-label">
                  <span className="lv-smallcaps">{listing.title}</span>
                  <span>
                    {listing.beds} bed · {listing.baths} bath · {listing.sqft} sq ft · {listing.price}
                  </span>
                  <span>{listing.type}</span>
                </p>
              </div>

              <h3 className="lv-thanks__h">Want a quieter second look?</h3>
              <p className="lv-book__lede">Book a private showing with {listing.agent}. Pick a day and a time in the next week.</p>
              <ShowingPicker key={visit} listing={listing} contact={{ name: a.name.trim(), email: a.email.trim(), phone: a.phone.trim() }} origin="open-house" idPrefix="gb-sp" />

              <button type="button" className="lv-btn lv-btn--line lv-btn--wide lv-thanks__next" onClick={nextGuest}>
                Clear the page for the next guest
              </button>
            </div>
          )}
        </section>
      </div>

      <footer className="lv-book__foot">
        <button type="button" className="lv-textlink" onClick={onExit}>
          Leave the guest book and see the full website
        </button>
      </footer>
    </div>
  );
}
