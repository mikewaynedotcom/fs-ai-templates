import { useRef, useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { filesToDataUrls } from "@/lib/photos";
import { Swatch, type Material } from "./Board";

// EDIT: the choices offered in the estimate request.
export const PROJECT_TYPES: { value: string; hint: string; m: Material }[] = [
  { value: "Kitchen", hint: "Same footprint or a new layout", m: "moss" },
  { value: "Bathroom", hint: "Full gut or a refresh", m: "tile" },
  { value: "Basement", hint: "Moisture first, then finish", m: "stone" },
  { value: "Brownstone restoration", hint: "Plaster, trim, floors, stairs", m: "plaster" },
  { value: "Flooring", hint: "Wood or tile", m: "oak" },
  { value: "Other", hint: "Tell us in the next step", m: "brass" },
];
const BUDGETS = ["Under $25k", "$25k to $60k", "$60k to $120k", "$120k and up", "Not sure yet"];
const STARTS = [
  "As soon as possible",
  "In 1 to 3 months",
  "In 3 to 6 months",
  "Later this year",
  "Just planning for now",
];
// Each step is a swatch on the board: tile chip, oak plank, brass, plaster.
const STEPS: { name: string; m: Material }[] = [
  { name: "Project", m: "tile" },
  { name: "Scope", m: "oak" },
  { name: "Photos", m: "brass" },
  { name: "Contact", m: "plaster" },
];
const MAX_PHOTOS = 4;

type Form = {
  project: string;
  scope: string;
  budget: string;
  start: string;
  photos: string[];
  name: string;
  email: string;
  phone: string;
  address: string;
  contactBy: string;
};
const EMPTY: Form = {
  project: "",
  scope: "",
  budget: "",
  start: "",
  photos: [],
  name: "",
  email: "",
  phone: "",
  address: "",
  contactBy: "Phone call",
};

export default function EstimateForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [done, setDone] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((cur) => ({ ...cur, [k]: v }));

  function check(s: number): string | null {
    if (s === 0 && !f.project) return "Pick the kind of project first.";
    if (s === 1) {
      if (f.scope.trim().length < 10)
        return "Tell us a little about the work, a sentence or two is fine.";
      if (!f.budget) return "Pick a rough budget range. It only helps us plan the visit.";
      if (!f.start) return "Let us know when you hope to start.";
    }
    if (s === 3) {
      if (!f.name.trim()) return "Please add your name.";
      if (!f.email.trim() && !f.phone.trim())
        return "Add an email or a phone number so we can reach you.";
      if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim()))
        return "That email address looks incomplete.";
    }
    return null;
  }

  function go(to: number) {
    setError(null);
    setStep(to);
    requestAnimationFrame(() => panel.current?.focus());
  }

  function next() {
    const problem = check(step);
    if (problem) return setError(problem);
    go(step + 1);
  }

  async function addPhotos(files: FileList | null) {
    if (!files || !files.length) return;
    const room = MAX_PHOTOS - f.photos.length;
    if (room <= 0) return setError(`Up to ${MAX_PHOTOS} photos. Remove one to add another.`);
    setError(null);
    setReading(true);
    try {
      const urls = await filesToDataUrls(files, room);
      if (!urls.length) setError("Those files don't look like photos.");
      set("photos", [...f.photos, ...urls].slice(0, MAX_PHOTOS));
    } catch (e) {
      setError(e instanceof Error ? e.message : "That photo could not be read.");
    } finally {
      setReading(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (step < 3) return next();
    for (let s = 0; s < 4; s++) {
      const problem = check(s);
      if (problem) {
        setError(problem);
        if (s !== step) setStep(s);
        return;
      }
    }
    setBusy(true);
    setError(null);
    try {
      await submitLead({
        kind: "estimate",
        pipeline: "sales",
        name: f.name.trim(),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        ...(f.phone.trim() ? { phone: f.phone.trim() } : {}),
        message: f.scope.trim(),
        photos: f.photos,
        details: {
          project: f.project,
          scope: f.scope.trim(),
          budget: f.budget,
          start: f.start,
          address: f.address.trim(),
          contact_by: f.contactBy,
        },
      });
      setDone(true);
      requestAnimationFrame(() => panel.current?.focus());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again, or call us.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="est est-done" ref={panel} tabIndex={-1} aria-live="polite">
        <p className="est-kicker">Pinned to our board</p>
        <h3 className="est-done-title">
          Thanks, {f.name.trim().split(" ")[0]}. Your {f.project.toLowerCase()} request is with us.
        </h3>
        {/* EDIT: what happens next, in your own words */}
        <p className="est-done-body">
          We read every request ourselves. Expect a{" "}
          {f.contactBy === "Email" ? "reply by email" : "call"} to set up a site visit. If something
          about the job changes before then, just reply and tell us.
        </p>
        <dl className="est-summary">
          <div>
            <dt>Project</dt>
            <dd>{f.project}</dd>
          </div>
          <div>
            <dt>Budget</dt>
            <dd>{f.budget}</dd>
          </div>
          <div>
            <dt>Hoped start</dt>
            <dd>{f.start}</dd>
          </div>
          <div>
            <dt>Photos</dt>
            <dd>{f.photos.length ? `${f.photos.length} attached` : "None yet"}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="btn btn-quiet"
          onClick={() => {
            setF(EMPTY);
            setDone(false);
            setStep(0);
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="est" onSubmit={submit} noValidate>
      <ol className="est-steps" aria-label="Estimate request steps">
        {STEPS.map((s, i) => (
          <li
            key={s.name}
            className={i === step ? "is-now" : i < step ? "is-done" : ""}
            aria-current={i === step ? "step" : undefined}
          >
            <Swatch m={s.m} className="est-step-sw" />
            <span className="est-step-name">
              <span className="est-step-n">{i + 1}</span> {s.name}
              {i < step && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        ))}
      </ol>

      <div className="est-panel" ref={panel} tabIndex={-1}>
        {step === 0 && (
          <fieldset>
            <legend className="est-q">What kind of project is it?</legend>
            <div className="est-types">
              {PROJECT_TYPES.map((t) => (
                <label key={t.value} className={`est-type ${f.project === t.value ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="project"
                    value={t.value}
                    checked={f.project === t.value}
                    onChange={() => set("project", t.value)}
                  />
                  <Swatch m={t.m} className="est-type-sw" />
                  <span className="est-type-name">{t.value}</span>
                  <span className="est-type-hint">{t.hint}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <div className="est-grid">
            <div className="field field-wide">
              <label htmlFor="est-scope" className="est-q">
                What would you like done?
              </label>
              <p className="field-help" id="est-scope-help">
                Which rooms, and what bothers you about them now. Plain words are perfect.
              </p>
              <textarea
                id="est-scope"
                rows={5}
                value={f.scope}
                aria-describedby="est-scope-help"
                onChange={(e) => set("scope", e.target.value)}
                placeholder="e.g. Galley kitchen on the parlor floor. Old cabinets, one outlet, no counter space. We'd like to open it to the dining room if the wall allows."
              />
            </div>
            <fieldset className="field">
              <legend className="field-label">Rough budget</legend>
              <div className="chips">
                {BUDGETS.map((b) => (
                  <label key={b} className={`chip ${f.budget === b ? "is-on" : ""}`}>
                    <input
                      type="radio"
                      name="budget"
                      value={b}
                      checked={f.budget === b}
                      onChange={() => set("budget", b)}
                    />
                    {b}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="est-start" className="field-label">
                When do you hope to start?
              </label>
              <select id="est-start" value={f.start} onChange={(e) => set("start", e.target.value)}>
                <option value="">Choose one</option>
                {STARTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="est-q" id="est-photos-q">
              Add a few photos of the space
            </p>
            <p className="field-help">
              Up to {MAX_PHOTOS}. Wide shots of the room help most, plus one close-up of anything
              that worries you. Optional, but it makes the first conversation much better.
            </p>
            <div className="photo-slots">
              {f.photos.map((src, i) => (
                <figure key={i} className="photo-slot has-photo">
                  <img src={src} alt={`Your photo ${i + 1}`} />
                  <figcaption>Photo {i + 1}</figcaption>
                  <button
                    type="button"
                    className="photo-remove"
                    onClick={() =>
                      set(
                        "photos",
                        f.photos.filter((_, j) => j !== i),
                      )
                    }
                    aria-label={`Remove photo ${i + 1}`}
                  >
                    Remove
                  </button>
                </figure>
              ))}
              {f.photos.length < MAX_PHOTOS && (
                <label className="photo-slot photo-add">
                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/*"
                    multiple
                    aria-labelledby="est-photos-q"
                    onChange={(e) => void addPhotos(e.target.files)}
                  />
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                    <path d="M4 7h3l1.5-2h7L17 7h3v12H4z M12 10.5a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                  </svg>
                  <span>
                    {reading
                      ? "Reading photo..."
                      : f.photos.length
                        ? "Add another"
                        : "Choose photos"}
                  </span>
                </label>
              )}
              {Array.from({ length: Math.max(0, MAX_PHOTOS - f.photos.length - 1) }).map((_, i) => (
                <div key={`e${i}`} className="photo-slot photo-empty" aria-hidden="true" />
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="est-grid">
            <p className="est-q field-wide">Where can we reach you?</p>
            <div className="field">
              <label htmlFor="est-name" className="field-label">
                Your name
              </label>
              <input
                id="est-name"
                autoComplete="name"
                value={f.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="est-phone" className="field-label">
                Phone
              </label>
              <input
                id="est-phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={f.phone}
                onChange={(e) => set("phone", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="est-email" className="field-label">
                Email
              </label>
              <input
                id="est-email"
                type="email"
                autoComplete="email"
                value={f.email}
                onChange={(e) => set("email", e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="est-address" className="field-label">
                Neighborhood or address <span className="opt">(optional)</span>
              </label>
              <input
                id="est-address"
                autoComplete="street-address"
                value={f.address}
                onChange={(e) => set("address", e.target.value)}
              />
            </div>
            <fieldset className="field field-wide">
              <legend className="field-label">Best way to reach you</legend>
              <div className="chips">
                {["Phone call", "Text message", "Email"].map((c) => (
                  <label key={c} className={`chip ${f.contactBy === c ? "is-on" : ""}`}>
                    <input
                      type="radio"
                      name="contact-by"
                      value={c}
                      checked={f.contactBy === c}
                      onChange={() => set("contactBy", c)}
                    />
                    {c}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}
      </div>

      <p className="est-error" role="alert">
        {error}
      </p>

      <div className="est-nav">
        {step > 0 ? (
          <button type="button" className="btn btn-quiet" onClick={() => go(step - 1)}>
            Back
          </button>
        ) : (
          <span />
        )}
        <span className="est-count">
          Step {step + 1} of {STEPS.length}
        </span>
        {step < 3 ? (
          <button type="button" className="btn btn-primary" onClick={next} disabled={reading}>
            {step === 2 && !f.photos.length ? "Skip photos for now" : "Continue"}
          </button>
        ) : (
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? "Sending..." : "Send my request"}
          </button>
        )}
      </div>
    </form>
  );
}
