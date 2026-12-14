import { useState, type FormEvent } from "react";
import { submitLead } from "@/lib/leads";

const REASONS = [
  { value: "guest", label: "Be a guest" },
  { value: "sponsor", label: "Sponsor the show" },
  { value: "speaking", label: "Speaking" },
  { value: "general", label: "Something else" },
];

type State = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const kind = String(data.get("reason") ?? "general");
    if (!name || !email || !message) {
      setState("error");
      setError("Please add your name, email and a short note.");
      return;
    }
    setState("sending");
    try {
      await submitLead({
        kind,
        name,
        email,
        message,
        details: { reason: kind, link: String(data.get("link") ?? "").trim() || undefined },
      });
      form.reset();
      setState("sent");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "That did not send. Please try again.");
    }
  }

  if (state === "sent") {
    return (
      <div className="sa-status sa-status-ok" role="status">
        <p className="sa-h3">Thank you. Your note is in.</p>
        <p style={{ margin: 0 }}>We read every message and reply within a week.</p>
        <button
          type="button"
          className="sa-link"
          style={{
            background: "none",
            border: 0,
            padding: 0,
            marginTop: "1rem",
            cursor: "pointer",
            color: "inherit",
            font: "inherit",
            textDecoration: "underline",
          }}
          onClick={() => setState("idle")}
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form className="sa-form" onSubmit={onSubmit} noValidate>
      <fieldset className="sa-reasons">
        <legend className="sa-legend">What is this about?</legend>
        <div className="sa-reasons-grid">
          {REASONS.map((r, i) => (
            <label key={r.value} className="sa-reason">
              <input type="radio" name="reason" value={r.value} defaultChecked={i === 0} />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sa-form-2">
        <div className="sa-field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" name="name" className="sa-input" autoComplete="name" required />
        </div>
        <div className="sa-field">
          <label htmlFor="c-email">Email</label>
          <input
            id="c-email"
            name="email"
            type="email"
            className="sa-input"
            autoComplete="email"
            required
          />
        </div>
      </div>
      <div className="sa-field">
        <label htmlFor="c-link">A link we should see (optional)</label>
        <input
          id="c-link"
          name="link"
          className="sa-input"
          placeholder="Website, social profile or media kit"
        />
      </div>
      <div className="sa-field">
        <label htmlFor="c-message">Your note</label>
        <textarea id="c-message" name="message" className="sa-input" required />
      </div>
      {state === "error" && (
        <p className="sa-status sa-status-err" role="alert">
          {error}
        </p>
      )}
      <div>
        <button className="sa-btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send your note"}
        </button>
      </div>
    </form>
  );
}

/** Single-email capture used on Home (subscribe) and Members (waitlist). */
export function EmailCapture({ kind, cta, done }: { kind: string; cta: string; done: string }) {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const why = String(data.get("why") ?? "").trim();
    if (!name || !email) {
      setState("error");
      setError("Please add your first name and email.");
      return;
    }
    setState("sending");
    try {
      await submitLead({
        kind,
        name,
        email,
        ...(why ? { message: why } : {}),
        details: { form: kind },
      });
      form.reset();
      setState("sent");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "That did not go through. Please try again.");
    }
  }

  if (state === "sent") {
    return (
      <p className="sa-status sa-status-ok" role="status">
        {done}
      </p>
    );
  }
  const id = `cap-${kind}`;
  return (
    <form className="sa-form" onSubmit={onSubmit} noValidate>
      <div className="sa-form-2">
        <div className="sa-field">
          <label htmlFor={`${id}-name`}>First name</label>
          <input
            id={`${id}-name`}
            name="name"
            className="sa-input"
            autoComplete="given-name"
            required
          />
        </div>
        <div className="sa-field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            className="sa-input"
            autoComplete="email"
            required
          />
        </div>
      </div>
      {kind === "member" && (
        <div className="sa-field">
          <label htmlFor={`${id}-why`}>What are you starting? (optional)</label>
          <input id={`${id}-why`} name="why" className="sa-input" />
        </div>
      )}
      {state === "error" && (
        <p className="sa-status sa-status-err" role="alert">
          {error}
        </p>
      )}
      <div>
        <button className="sa-btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : cta}
        </button>
      </div>
    </form>
  );
}
