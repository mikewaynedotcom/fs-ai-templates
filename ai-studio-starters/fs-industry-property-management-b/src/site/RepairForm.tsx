import { useState, type ChangeEvent, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";
import { filesToDataUrls } from "@/lib/photos";
import { BRAND } from "@/brand";

// EDIT: repair categories tenants choose from.
const ISSUES = [
  "No heat or hot water",
  "Leak or water damage",
  "Plumbing: toilet, sink, drain",
  "Electrical or lights",
  "Appliance",
  "Pests",
  "Door, lock or buzzer",
  "Windows",
  "Something else",
];
const URGENCY = [
  { value: "Emergency", hint: "No heat, an active leak, no power, or you can't lock your door" },
  { value: "Soon", hint: "Needs attention in the next few days" },
  { value: "Routine", hint: "Can wait for a scheduled visit" },
];

type Fields = {
  address: string;
  unit: string;
  issue: string;
  urgency: string;
  description: string;
  name: string;
  phone: string;
  email: string;
  entry: boolean;
};
const EMPTY: Fields = {
  address: "",
  unit: "",
  issue: "",
  urgency: "",
  description: "",
  name: "",
  phone: "",
  email: "",
  entry: false,
};
type Errors = Partial<Record<keyof Fields | "photos", string | undefined>>;

export default function RepairForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [photos, setPhotos] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [done, setDone] = useState<{ urgency: string } | null>(null);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((cur) => ({ ...cur, [k]: v }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  const onPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !files.length) return;
    const room = 3 - photos.length;
    if (room <= 0) {
      setErrors((cur) => ({ ...cur, photos: "Three photos is the most we can take here." }));
      e.target.value = "";
      return;
    }
    try {
      const urls = await filesToDataUrls(files, room);
      setPhotos((cur) => [...cur, ...urls].slice(0, 3));
      setErrors((cur) => ({
        ...cur,
        photos: files.length > room ? "We kept the first three photos." : undefined,
      }));
    } catch (err) {
      setErrors((cur) => ({
        ...cur,
        photos: err instanceof Error ? err.message : "That photo could not be read.",
      }));
    }
    e.target.value = "";
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!f.address.trim()) e.address = "Add the building address.";
    if (!f.unit.trim()) e.unit = "Add your apartment or unit.";
    if (!f.issue) e.issue = "Choose what kind of problem it is.";
    if (!f.urgency) e.urgency = "Let us know how urgent it is.";
    if (f.description.trim().length < 10)
      e.description = "A sentence or two helps the technician bring the right parts.";
    if (!f.name.trim()) e.name = "Please add your name.";
    if (!f.phone.trim() && !f.email.trim())
      e.phone = "Add a phone number or email so we can schedule.";
    setErrors(e);
    if (Object.values(e).some(Boolean)) {
      requestAnimationFrame(() => {
        const el = document.querySelector<HTMLElement>('#repair-form [aria-invalid="true"]');
        (el?.matches("fieldset") ? el.querySelector<HTMLElement>("input") : el)?.focus();
      });
      return;
    }
    setSending(true);
    setFailure(null);
    try {
      await submitLead({
        kind: "repair",
        pipeline: "tenants",
        status: "open",
        name: f.name.trim(),
        ...(f.phone.trim() ? { phone: f.phone.trim() } : {}),
        ...(f.email.trim() ? { email: f.email.trim() } : {}),
        message: f.description.trim(),
        photos,
        details: {
          address: f.address.trim(),
          unit: f.unit.trim(),
          issue: f.issue,
          urgency: f.urgency,
          entryPermission: f.entry
            ? "Yes, you may enter if I'm not home"
            : "Please schedule with me first",
        },
      });
      setDone({ urgency: f.urgency });
    } catch (err) {
      setFailure(err instanceof Error ? err.message : "That didn't go through. Please try again.");
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="kl-repair kl-repair--done" role="status" aria-live="polite" id="repair-form">
        <h3 className="kl-repair__title">Your repair request is in.</h3>
        <p>
          {done.urgency === "Emergency"
            ? `Because you marked this as an emergency, please also call our after-hours line at ${BRAND.emergencyPhone} so someone picks it up right away.`
            : "We'll reach out to schedule a visit. You'll hear from us before anyone comes to your door."}
        </p>
        <button
          type="button"
          className="kl-btn"
          onClick={() => {
            setF(EMPTY);
            setPhotos([]);
            setDone(null);
          }}
        >
          Report another problem
        </button>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p className="kl-field__error" id={`rf-${k}-err`}>
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `rf-${k}-err` } : {};

  return (
    <form className="kl-repair" id="repair-form" onSubmit={onSubmit} noValidate>
      <div className="kl-row">
        <div className="kl-field">
          <label className="kl-field__label" htmlFor="rf-address">
            Building address
          </label>
          <input
            id="rf-address"
            className="kl-input"
            autoComplete="street-address"
            value={f.address}
            onChange={(e) => set("address", e.target.value)}
            {...aria("address")}
          />
          {err("address")}
        </div>
        <div className="kl-field kl-field--narrow">
          <label className="kl-field__label" htmlFor="rf-unit">
            Apartment
          </label>
          <input
            id="rf-unit"
            className="kl-input"
            value={f.unit}
            onChange={(e) => set("unit", e.target.value)}
            placeholder="2R"
            {...aria("unit")}
          />
          {err("unit")}
        </div>
      </div>

      <div className="kl-field">
        <label className="kl-field__label" htmlFor="rf-issue">
          What's the problem?
        </label>
        <select
          id="rf-issue"
          className="kl-input kl-select"
          value={f.issue}
          onChange={(e) => set("issue", e.target.value)}
          {...aria("issue")}
        >
          <option value="">Choose one</option>
          {ISSUES.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
        {err("issue")}
      </div>

      <fieldset className="kl-field" {...aria("urgency")}>
        <legend className="kl-field__label">How urgent is it?</legend>
        <div className="kl-urgency">
          {URGENCY.map((u) => (
            <label
              key={u.value}
              className={`kl-urgency__opt${u.value === "Emergency" ? " is-emergency" : ""}`}
            >
              <input
                type="radio"
                name="urgency"
                value={u.value}
                checked={f.urgency === u.value}
                onChange={() => set("urgency", u.value)}
              />
              <span className="kl-urgency__name">{u.value}</span>
              <span className="kl-urgency__hint">{u.hint}</span>
            </label>
          ))}
        </div>
        {err("urgency")}
      </fieldset>

      <div className="kl-field">
        <label className="kl-field__label" htmlFor="rf-description">
          Describe what's happening
        </label>
        <textarea
          id="rf-description"
          className="kl-input kl-textarea"
          rows={4}
          value={f.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Where it is, when it started, and anything you've already tried."
          {...aria("description")}
        />
        {err("description")}
      </div>

      <div className="kl-field">
        <span className="kl-field__label" id="rf-photos-label">
          Photos <span className="kl-optional">Up to 3</span>
        </span>
        <div className="kl-photos">
          {photos.map((p, i) => (
            <figure key={i} className="kl-photos__thumb">
              <img src={p} alt={`Photo ${i + 1} you added`} />
              <button
                type="button"
                className="kl-photos__remove"
                onClick={() => setPhotos((cur) => cur.filter((_, j) => j !== i))}
                aria-label={`Remove photo ${i + 1}`}
              >
                <svg viewBox="0 0 24 24" className="kl-icon" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </figure>
          ))}
          {photos.length < 3 && (
            <label className="kl-photos__add">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={onPhotos}
                aria-labelledby="rf-photos-label"
                {...aria("photos")}
              />
              <svg viewBox="0 0 24 24" className="kl-icon" aria-hidden="true">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
              <span>Add a photo</span>
            </label>
          )}
        </div>
        {err("photos")}
      </div>

      <div className="kl-row kl-row--three">
        <div className="kl-field">
          <label className="kl-field__label" htmlFor="rf-name">
            Your name
          </label>
          <input
            id="rf-name"
            className="kl-input"
            autoComplete="name"
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
            {...aria("name")}
          />
          {err("name")}
        </div>
        <div className="kl-field">
          <label className="kl-field__label" htmlFor="rf-phone">
            Phone
          </label>
          <input
            id="rf-phone"
            className="kl-input"
            type="tel"
            autoComplete="tel"
            value={f.phone}
            onChange={(e) => set("phone", e.target.value)}
            {...aria("phone")}
          />
          {err("phone")}
        </div>
        <div className="kl-field">
          <label className="kl-field__label" htmlFor="rf-email">
            Email <span className="kl-optional">Optional</span>
          </label>
          <input
            id="rf-email"
            className="kl-input"
            type="email"
            autoComplete="email"
            value={f.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </div>
      </div>

      <label className="kl-check">
        <input type="checkbox" checked={f.entry} onChange={(e) => set("entry", e.target.checked)} />
        <span className="kl-check__box" aria-hidden="true" />
        <span>The technician may let themselves in if I'm not home.</span>
      </label>

      {failure && (
        <p className="kl-form__failure" role="alert">
          {failure}
        </p>
      )}
      <div className="kl-form__actions">
        <button type="submit" className="kl-btn" disabled={sending}>
          {sending ? "Sending…" : "Send repair request"}
        </button>
      </div>
    </form>
  );
}
