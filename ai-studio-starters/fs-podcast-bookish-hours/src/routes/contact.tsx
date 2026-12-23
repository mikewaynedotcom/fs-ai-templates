import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout from "@/site/Layout";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

/** Contact rows. The email, phone and Instagram rows show once src/brand.ts is filled in. */
const DESK = [
  { label: "Books", value: "Suggest a title for the show" },
  { label: "Guests", value: "Authors, translators and librarians" },
  { label: "Email", value: BRAND.email },
  { label: "Phone", value: BRAND.phone },
  { label: "Instagram", value: BRAND.instagram },
].filter((d) => d.value);

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

const REASONS = [
  { value: "guest", label: "Be a guest" },
  { value: "sponsor", label: "Sponsor the show" },
  { value: "speaking", label: "Speaking" },
  { value: "general", label: "General" },
];

function Contact() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const reason = String(f.get("reason") || "general");
    setState("busy");
    try {
      await submitLead({
        kind: reason,
        name: String(f.get("name") || ""),
        email: String(f.get("email") || ""),
        message: String(f.get("message") || ""),
        details: { reason, book: String(f.get("book") || "") },
      });
      setState("ok");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("err");
    }
  }
  return (
    <Layout>
      <div className="wrap" style={{ padding: "72px 0 40px" }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Contact</div>
            <h1 className="display h-xl" style={{ marginTop: 10 }}>
              Write in
            </h1>
          </div>
          <p className="lede" style={{ margin: 0 }}>
            Pitch yourself as a guest, ask about sponsoring, or just tell us what you're reading.
            Every note is read.
          </p>
        </div>
        <div className="split" style={{ alignItems: "start" }}>
          {state === "ok" ? (
            <div className="ok" role="status">
              <strong>Thank you. Your note is in.</strong>
              <p style={{ margin: "6px 0 0" }}>We reply by email.</p>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <fieldset className="field reasons">
                <legend>What's this about?</legend>
                {REASONS.map((r, i) => (
                  <label key={r.value} className="reason">
                    <input type="radio" name="reason" value={r.value} defaultChecked={i === 0} />
                    <span>{r.label}</span>
                  </label>
                ))}
              </fieldset>
              <div className="row2">
                <div className="field">
                  <label htmlFor="c-name">Your name</label>
                  <input id="c-name" name="name" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-book">A book you'd love to discuss (optional)</label>
                <input id="c-book" name="book" />
              </div>
              <div className="field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" name="message" rows={6} required />
              </div>
              {state === "err" && (
                <p className="err" role="alert">
                  {msg}
                </p>
              )}
              <div>
                <button className="btn" disabled={state === "busy"}>
                  {state === "busy" ? "Sending..." : "Send note"}
                </button>
              </div>
            </form>
          )}
          <aside className="due" style={{ maxWidth: "none" }}>
            <h3>Reference desk</h3>
            <div className="sub">How to reach us</div>
            <table>
              <tbody>
                {DESK.map((d) => (
                  <tr key={d.label}>
                    <th scope="row">{d.label}</th>
                    <td>{d.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
