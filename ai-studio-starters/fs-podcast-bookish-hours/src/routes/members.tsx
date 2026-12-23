import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/members")({
  head: () => ({ meta: [{ title: `Reading Club · ${BRAND.name}` }] }),
  component: Members,
});

// How a month in the reading club goes, shown on the due-date card.
const DUE = [
  { book: "Pick up the book", due: "Week 1" },
  { book: "Read to the halfway point", due: "Week 2" },
  { book: "Finish, and mark a favorite page", due: "Week 3" },
  { book: "Meet live and talk it over", due: "Week 4" },
];

function Members() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "member",
        name: String(f.get("name") || ""),
        email: String(f.get("email") || ""),
        message: String(f.get("message") || ""),
        details: { plan: "monthly reading club", price: BRAND.memberPrice },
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
            <div className="eyebrow">Members</div>
            <h1 className="display h-xl" style={{ marginTop: 10 }}>
              The reading club
            </h1>
          </div>
          <p className="lede" style={{ margin: 0 }}>
            One book a month, read together. A live discussion at the end, and a calm space for
            notes in between.
          </p>
        </div>
        <div className="split" style={{ alignItems: "start" }}>
          <div className="due">
            <h3>Date due</h3>
            <div className="sub">{BRAND.name} reading club · how a month goes</div>
            <table>
              <thead>
                <tr>
                  <th scope="col">What to do</th>
                  <th scope="col">When</th>
                </tr>
              </thead>
              <tbody>
                {DUE.map((d, i) => (
                  <tr key={i}>
                    <td>{d.book}</td>
                    <td>{d.due && <span className="stamp">{d.due}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="display h-md">What membership includes</h2>
            <ul className="muted" style={{ paddingLeft: 20, display: "grid", gap: 8 }}>
              <li>The next book announced a month early</li>
              <li>A live monthly discussion{BRAND.host && ` with ${BRAND.host}`}</li>
              <li>Members-only bonus episodes</li>
              <li>A reading guide for each book</li>
            </ul>
            {BRAND.memberPrice && (
              <p style={{ fontFamily: "var(--bh-display)", fontSize: 32, margin: "24px 0 4px" }}>
                {BRAND.memberPrice}
              </p>
            )}
          </div>
        </div>
      </div>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <Photo
            name="shelf-plant.webp"
            alt="A shelf of well-worn books beside a small trailing plant"
            loading="lazy"
          />
          {state === "ok" ? (
            <div className="ok" role="status">
              <strong>Your card is filed.</strong>
              <p style={{ margin: "6px 0 0" }}>
                We'll email you the joining details and this month's book.
              </p>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <h2 className="display h-md">Ask for a library card</h2>
              <div className="row2">
                <div className="field">
                  <label htmlFor="m-name">Your name</label>
                  <input id="m-name" name="name" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="m-email">Email</label>
                  <input id="m-email" name="email" type="email" required autoComplete="email" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="m-msg">What do you love to read? (optional)</label>
                <textarea id="m-msg" name="message" rows={4} />
              </div>
              {state === "err" && (
                <p className="err" role="alert">
                  {msg}
                </p>
              )}
              <div>
                <button className="btn" disabled={state === "busy"}>
                  {state === "busy" ? "Filing..." : "Join the club"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
