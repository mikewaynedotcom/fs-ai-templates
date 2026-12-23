import { useMemo, useState } from "react";
import { submitLead } from "@/lib/leads";
import {
  FIRST,
  LISTINGS,
  REASONS,
  SHOWING_TIMES,
  findListing,
  showingDays,
  type Listing,
} from "./listings";

type Contact = { name: string; email: string; phone: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Pick a day and a time for a private showing, then save it as a "showing" request.
 * With `contact` (after an open-house sign-in) it skips the name and email fields.
 */
export default function ShowingPicker({
  listing: initial,
  contact,
  origin,
  idPrefix = "sp",
}: {
  listing?: Listing | null;
  contact?: Contact;
  origin: "open-house" | "website";
  idPrefix?: string;
}) {
  const days = useMemo(() => showingDays(), []);
  const [slug, setSlug] = useState(initial?.slug ?? FIRST?.slug ?? "");
  const [reason, setReason] = useState(REASONS[0] ?? "");
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState<Contact>(contact ?? { name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Partial<Record<"day" | "time" | "name" | "email", string>>>(
    {},
  );
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [problem, setProblem] = useState<string | null>(null);

  const listing = findListing(slug) ?? FIRST;
  const chosenDay = days.find((d) => d.key === day);
  const slotLabel =
    chosenDay && time
      ? `${chosenDay.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}, ${time}`
      : "";

  async function send() {
    const e: Partial<Record<"day" | "time" | "name" | "email", string>> = {};
    if (!day) e.day = "Choose a day.";
    if (!time) e.time = "Choose a time.";
    if (!contact) {
      if (!form.name.trim()) e.name = "Please add your name.";
      if (!EMAIL.test(form.email.trim())) e.email = "Please add an email we can write back to.";
    }
    setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    setProblem(null);
    try {
      await submitLead({
        kind: "showing",
        name: form.name.trim(),
        email: form.email.trim(),
        ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
        details: {
          ...(listing
            ? {
                listing: `${listing.title}, ${listing.neighborhood}`,
                listing_slug: listing.slug,
                host_agent: listing.agent,
              }
            : { listing: reason, listing_slug: "" }),
          slot: `${day} ${time}`,
          slot_label: slotLabel,
          booked_from: origin,
        },
        source: origin === "open-house" ? "open house" : "website",
      });
      setState("done");
    } catch (err) {
      setState("idle");
      setProblem(err instanceof Error ? err.message : "That didn't go through. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="sk-showing sk-showing--done" role="status">
        <p className="sk-kicker">{listing ? "Showing requested" : "Time requested"}</p>
        <p className="sk-showing__confirm">{slotLabel}</p>
        <p className="sk-showing__where">
          {listing ? `${listing.title}, ${listing.neighborhood}` : reason}
        </p>
        <p>
          {listing ? listing.agent : "We"} will confirm by email{form.phone ? " or text" : ""}. If
          the time doesn't work, we'll offer the closest one that does.
        </p>
      </div>
    );
  }

  return (
    <div className="sk-showing">
      {!listing && (
        <div className="sk-field">
          <label htmlFor={`${idPrefix}-reason`}>How can we help?</label>
          <select
            id={`${idPrefix}-reason`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          >
            {REASONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      )}
      {listing && !initial && (
        <div className="sk-field">
          <label htmlFor={`${idPrefix}-listing`}>Which home?</label>
          <select id={`${idPrefix}-listing`} value={slug} onChange={(e) => setSlug(e.target.value)}>
            {LISTINGS.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.title}, {l.neighborhood}
              </option>
            ))}
          </select>
        </div>
      )}

      <fieldset className="sk-days">
        <legend>Pick a day</legend>
        <div className="sk-days__row">
          {days.map((d) => (
            <label key={d.key} className={`sk-day ${day === d.key ? "is-on" : ""}`}>
              <input
                type="radio"
                name={`${idPrefix}-day`}
                value={d.key}
                checked={day === d.key}
                onChange={() => setDay(d.key)}
              />
              <span className="sk-day__wd">{d.weekday}</span>
              <span className="sk-day__n">{d.day}</span>
              <span className="sk-day__m">{d.month}</span>
            </label>
          ))}
        </div>
        {errors.day && <p className="sk-error">{errors.day}</p>}
      </fieldset>

      <fieldset className="sk-times">
        <legend>Pick a time</legend>
        <div className="sk-times__row">
          {SHOWING_TIMES.map((t) => (
            <label key={t} className={`sk-chip ${time === t ? "is-on" : ""}`}>
              <input
                type="radio"
                name={`${idPrefix}-time`}
                value={t}
                checked={time === t}
                onChange={() => setTime(t)}
              />
              {t}
            </label>
          ))}
        </div>
        {errors.time && <p className="sk-error">{errors.time}</p>}
      </fieldset>

      {!contact && (
        <div className="sk-fields-2">
          <div className="sk-field">
            <label htmlFor={`${idPrefix}-name`}>Your name</label>
            <input
              id={`${idPrefix}-name`}
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="sk-error">{errors.name}</p>}
          </div>
          <div className="sk-field">
            <label htmlFor={`${idPrefix}-email`}>Email</label>
            <input
              id={`${idPrefix}-email`}
              type="email"
              autoComplete="email"
              inputMode="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="sk-error">{errors.email}</p>}
          </div>
          <div className="sk-field">
            <label htmlFor={`${idPrefix}-phone`}>
              Mobile <span className="sk-optional">optional, for a text confirmation</span>
            </label>
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
        </div>
      )}

      {problem && (
        <p className="sk-error" role="alert">
          {problem}
        </p>
      )}
      <div className="sk-showing__foot">
        <button
          type="button"
          className="sk-btn sk-btn--solid"
          onClick={send}
          disabled={state === "sending"}
        >
          {state === "sending" ? "Sending…" : "Request this time"}
        </button>
        <p className="sk-hint">
          {!slotLabel
            ? "Plan on about thirty minutes."
            : listing
              ? `${slotLabel} at ${listing.title.toLowerCase()}`
              : slotLabel}
        </p>
      </div>
    </div>
  );
}
