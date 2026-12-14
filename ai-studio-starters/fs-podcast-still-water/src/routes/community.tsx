import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import Layout, { Arch } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";
import { submitLead } from "@/lib/leads";

export const Route = createFileRoute("/community")({
  head: () => ({ meta: [{ title: `Community · ${BRAND.name}` }] }),
  component: Community,
});

function Community() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await submitLead({
        kind: "member",
        name: String(f.get("name") ?? ""),
        email: String(f.get("email") ?? ""),
        message: String(f.get("prayer") ?? ""),
        details: { circle: "prayer and rest circle", time: String(f.get("time") ?? "") },
      });
      setState("ok");
    } catch {
      setState("err");
    }
  }
  return (
    <Layout>
      <section className="sw-row">
        <p className="sw-note">
          The circle
          <i>Prayer and rest, together</i>
        </p>
        <div className="sw-main">
          <h1>
            You don't have to rest <em>alone</em>.
          </h1>
          <p className="sw-lede">
            A small online circle that meets once a month to pray, read, and sit quietly together.
            Cameras optional.
          </p>
          <p>
            Placeholder details. Say when it meets, how long, whether it is free, and how many women
            each circle holds.
          </p>
        </div>
        <div className="sw-aside">
          <Arch caption="Dawn, before the wind.">
            <Photo name="still-water-dawn.webp" alt="Still lake water at dawn with reeds" />
          </Arch>
        </div>
      </section>
      <section className="sw-row">
        <p className="sw-note">
          Join
          <i>We'll write with the next date</i>
        </p>
        <div className="sw-main">
          <h2>Save a seat in the circle.</h2>
          {state === "ok" ? (
            <div className="sw-ok" role="status">
              <h3>You're on the list.</h3>
              <p>We'll email you the next gathering date and how to join.</p>
            </div>
          ) : (
            <form className="sw-form" onSubmit={onSubmit}>
              <div className="sw-field">
                <label htmlFor="m-name">Your name</label>
                <input id="m-name" name="name" required autoComplete="name" />
              </div>
              <div className="sw-field">
                <label htmlFor="m-email">Email</label>
                <input id="m-email" name="email" type="email" required autoComplete="email" />
              </div>
              <div className="sw-field">
                <label htmlFor="m-time">Best time for you</label>
                <select id="m-time" name="time" defaultValue="Weekday evening">
                  <option>Weekday morning</option>
                  <option>Weekday evening</option>
                  <option>Saturday morning</option>
                </select>
              </div>
              <div className="sw-field">
                <label htmlFor="m-prayer">
                  Anything you'd like us to pray for? (optional, kept private)
                </label>
                <textarea id="m-prayer" name="prayer" />
              </div>
              {state === "err" ? (
                <p className="sw-err" role="alert">
                  That didn't go through. Please try again.
                </p>
              ) : null}
              <div>
                <button className="sw-btn" disabled={state === "sending"}>
                  {state === "sending" ? "Sending" : "Join the circle"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
