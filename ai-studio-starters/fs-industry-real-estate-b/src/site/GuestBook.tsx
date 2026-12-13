import { useState } from "react";
import { submitLead } from "@/lib/leads";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { ListingLine, Sign, StripMap } from "./TransitMap";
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
const BLANK: Answers = {
  name: "",
  email: "",
  phone: "",
  withAgent: "",
  agentName: "",
  preapproved: "",
  timeline: "",
};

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
    <fieldset className="sk-choice">
      <legend>{legend}</legend>
      <div className="sk-choice__row">
        {options.map((o) => (
          <label key={o} className={`sk-chip sk-chip--lg ${value === o ? "is-on" : ""}`}>
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
            />
            {o}
          </label>
        ))}
      </div>
      {error && <p className="sk-error">{error}</p>}
    </fieldset>
  );
}

/** The open-house sign-in: /?openhouse=<slug>. Built for a tablet by the door or a phone after a QR scan. */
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
    if (!EMAIL.test(a.email.trim()))
      err.email = "We'll send the listing sheet here, so we need a working email.";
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
          agent:
            a.withAgent === "Yes"
              ? a.agentName.trim()
                ? `Yes: ${a.agentName.trim()}`
                : "Yes"
              : "No",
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

  const step = state === "done" ? 2 : 0;
  const steps = [
    { name: "Sign in", sub: "About a minute" },
    { name: "Listing emailed", sub: "Later today" },
    { name: "Book a showing", sub: "When it suits you" },
  ];

  return (
    <div className={`sk-book sk-book--${listing.line}`}>
      <header className="sk-book__top">
        <span className="sk-book__brand">{BRAND.name}</span>
        <Sign tone="paper" size="sm" dot={listing.line}>
          Open house · {listing.openHouse}
        </Sign>
      </header>

      <div className="sk-book__progress">
        <StripMap
          stops={steps}
          here={state === "done" ? 2 : 0}
          passed={step > 0}
          color={listing.line}
          label="Where you are in the open-house sign-in"
        />
      </div>

      <div className="sk-book__grid">
        {/* The listing */}
        <section className="sk-book__listing" aria-label="The listing">
          <Sign as="p" tone="navy" size="lg" dot={listing.line}>
            {listing.neighborhood}
          </Sign>
          {listing.photo ? (
            <figure className="sk-book__photo">
              <Photo name={listing.photo.name} alt={listing.photo.alt} />
            </figure>
          ) : (
            <div className="sk-slot sk-book__photo" role="note">
              Listing photographs go here
            </div>
          )}
          <h1 className="sk-book__title">{listing.title}</h1>
          <p className="sk-book__address">{listing.address}</p>
          <dl className="sk-specs">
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
          <p className="sk-book__host">Your host today is {listing.agent}.</p>
        </section>

        {/* The sign-in, then the thank-you */}
        <section className="sk-book__form" aria-live="polite">
          {state !== "done" ? (
            <form onSubmit={sign} noValidate>
              <p className="sk-kicker">Open-house sign-in</p>
              <h2 className="sk-book__h">Welcome in. Please sign in.</h2>
              <p className="sk-book__lede">
                We'll email you the full listing later today, with the floor plan and building
                details.
              </p>

              <div className="sk-field">
                <label htmlFor="gb-name">Your name</label>
                <input
                  id="gb-name"
                  autoComplete="name"
                  value={a.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="sk-error">{errors.name}</p>}
              </div>
              <div className="sk-field">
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
                {errors.email && <p className="sk-error">{errors.email}</p>}
              </div>
              <div className="sk-field">
                <label htmlFor="gb-phone">
                  Mobile <span className="sk-optional">optional</span>
                </label>
                <input
                  id="gb-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={a.phone}
                  onChange={(e) => set("phone", e.target.value)}
                />
              </div>

              <div id="gb-withAgent" tabIndex={-1}>
                <Choice
                  legend="Are you working with an agent?"
                  name="gb-agent"
                  options={["No", "Yes"]}
                  value={a.withAgent}
                  onChange={(v) => set("withAgent", v)}
                  error={errors.withAgent}
                />
              </div>
              {a.withAgent === "Yes" && (
                <div className="sk-field sk-field--indent">
                  <label htmlFor="gb-agentName">
                    Their name <span className="sk-optional">optional</span>
                  </label>
                  <input
                    id="gb-agentName"
                    value={a.agentName}
                    onChange={(e) => set("agentName", e.target.value)}
                  />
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
                  options={[
                    "Within 3 months",
                    "3 to 6 months",
                    "6 months or more",
                    "Just looking for now",
                  ]}
                  value={a.timeline}
                  onChange={(v) => set("timeline", v)}
                  error={errors.timeline}
                />
              </div>

              {problem && (
                <p className="sk-error" role="alert">
                  {problem}
                </p>
              )}
              <button
                type="submit"
                className="sk-btn sk-btn--solid sk-btn--wide"
                disabled={state === "sending"}
              >
                {state === "sending" ? "Signing in…" : "Sign in and get the listing"}
              </button>
              <p className="sk-hint">
                We only use this to send you the listing and follow up about this home. No mailing
                lists.
              </p>
            </form>
          ) : (
            <div className="sk-thanks">
              <p className="sk-kicker">You're signed in</p>
              <h2 className="sk-book__h">
                Thank you{first ? `, ${first}` : ""}. The listing is on its way.
              </h2>
              <p className="sk-book__lede">
                {listing.agent} will send it to {a.email.trim() || "your inbox"} today. Here's the
                short version while you look around.
              </p>
              <div className="sk-thanks__card">
                <p className="sk-thanks__title">{listing.title}</p>
                <p className="sk-thanks__facts">
                  {listing.beds} bed · {listing.baths} bath · {listing.sqft} sq ft · {listing.price}
                </p>
                <p className="sk-thanks__type">{listing.type}</p>
                <ListingLine line={listing.line} neighborhood={listing.neighborhood} />
              </div>

              <h3 className="sk-thanks__h">Want a quieter second look?</h3>
              <p className="sk-book__lede">
                Book a private showing with {listing.agent}. Pick a day and a time in the next week.
              </p>
              <ShowingPicker
                key={visit}
                listing={listing}
                contact={{ name: a.name.trim(), email: a.email.trim(), phone: a.phone.trim() }}
                origin="open-house"
                idPrefix="gb-sp"
              />

              <button
                type="button"
                className="sk-btn sk-btn--line sk-btn--wide sk-thanks__next"
                onClick={nextGuest}
              >
                Clear the page for the next guest
              </button>
            </div>
          )}
        </section>
      </div>

      <footer className="sk-book__foot">
        <button type="button" className="sk-textlink" onClick={onExit}>
          Leave the sign-in and see the full website
        </button>
      </footer>
    </div>
  );
}
