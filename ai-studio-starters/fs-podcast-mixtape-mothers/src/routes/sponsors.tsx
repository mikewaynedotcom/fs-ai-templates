import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";
import { Layout } from "@/site/Layout";

export const Route = createFileRoute("/sponsors")({
  head: () => ({ meta: [{ title: `Sponsors · ${BRAND.name}` }] }),
  component: Sponsors,
});

function Sponsors() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [err, setErr] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("busy");
    try {
      await submitLead({
        kind: "sponsor",
        name: String(fd.get("name") || ""),
        email: String(fd.get("email") || ""),
        message: String(fd.get("message") || ""),
        details: {
          brand: String(fd.get("brand") || ""),
          website: String(fd.get("website") || ""),
          timing: String(fd.get("timing") || ""),
        },
      });
      setState("ok");
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong. Please try again.");
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="mm-phero">
        <div className="mm-wrap">
          <p className="mm-eyebrow" style={{ color: "var(--mm-tomato-ink)" }}>
            For family brands
          </p>
          <h1 className="mm-d">Sponsor a side of the tape.</h1>
          <p className="lede">
            We partner with a small number of brands that make family life easier. Every read is in{" "}
            {BRAND.host}'s own voice, and only for products she would hand to a friend.
          </p>
        </div>
      </section>
      <section className="mm-sec">
        <div className="mm-wrap">
          <div className="mm-tiers">
            <div style={{ background: "var(--mm-mustard)" }}>
              <p className="mm-eyebrow">Side A</p>
              <h3>Opening read</h3>
              <p>A host-read message before the first song of the episode. Set your price here.</p>
            </div>
            <div>
              <p className="mm-eyebrow">Side B</p>
              <h3>Mid-tape read</h3>
              <p>A longer story-led read at the turnover point. Set your price here.</p>
            </div>
            <div>
              <p className="mm-eyebrow">Liner notes</p>
              <h3>Newsletter feature</h3>
              <p>A short note in the email that goes out with each episode. Set your price here.</p>
            </div>
          </div>
          <div className="mm-placeholder" style={{ marginTop: "1.5rem" }}>
            Your sponsor's logo. Add past partners here only with their permission.
          </div>
        </div>
      </section>
      <section className="mm-sec mm-band-mustard">
        <div className="mm-wrap mm-two">
          <div>
            <h2 className="mm-d" style={{ fontSize: "clamp(2rem,4.4vw,3.4rem)" }}>
              Start a sponsorship conversation.
            </h2>
            <p style={{ maxWidth: "36ch" }}>
              Tell us about your brand and timing. You will hear back within a week with the media
              kit and open dates.
            </p>
          </div>
          {state === "ok" ? (
            <p className="mm-alert ok" role="status">
              Thank you. Your inquiry is in, and a reply with the media kit is on its way.
            </p>
          ) : (
            <form className="mm-form" onSubmit={onSubmit}>
              <div className="row2">
                <div className="mm-field">
                  <label htmlFor="sp-name">Your name</label>
                  <input id="sp-name" name="name" required autoComplete="name" />
                </div>
                <div className="mm-field">
                  <label htmlFor="sp-email">Work email</label>
                  <input id="sp-email" name="email" type="email" required autoComplete="email" />
                </div>
              </div>
              <div className="row2">
                <div className="mm-field">
                  <label htmlFor="sp-brand">Brand</label>
                  <input id="sp-brand" name="brand" required />
                </div>
                <div className="mm-field">
                  <label htmlFor="sp-web">Website</label>
                  <input id="sp-web" name="website" type="url" placeholder="https://" />
                </div>
              </div>
              <div className="mm-field">
                <label htmlFor="sp-timing">Timing</label>
                <select id="sp-timing" name="timing" defaultValue="Next quarter">
                  <option>This month</option>
                  <option>Next quarter</option>
                  <option>Later this year</option>
                  <option>Not sure yet</option>
                </select>
              </div>
              <div className="mm-field">
                <label htmlFor="sp-msg">What would you like to share with listeners?</label>
                <textarea id="sp-msg" name="message" />
              </div>
              {state === "err" && (
                <p className="mm-alert err" role="alert">
                  {err}
                </p>
              )}
              <div>
                <button className="mm-btn" disabled={state === "busy"}>
                  {state === "busy" ? "Sending" : "Send inquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
