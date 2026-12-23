// Simple pages: thank-you, terms, privacy and refunds.
// The legal pages are a plain-language start. Have a lawyer read them before you sell (see README).
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BRAND, OFFER } from "@/brand";
import { Footer } from "./Footer";
import { STEPS } from "./content";
import "./theme.css";
import "./site.css";

function Shell({
  title,
  kicker,
  children,
}: {
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <div className="ss">
      <header className="plain-head wrap">
        <Link to="/" className="mark">
          <span className="mark-dot" aria-hidden="true" />
          {BRAND.name}
        </Link>
        <Link to="/" className="plain-back">
          ← Back to {BRAND.product}
        </Link>
      </header>
      <main id="main" className="wrap narrow plain">
        <p className="kicker kicker-left">{kicker}</p>
        <h1>{title}</h1>
        {children}
      </main>
      <Footer />
    </div>
  );
}

/** Where to write: the support address, or a reply to the receipt until one is set. */
const Write = ({ start = "write to" }: { start?: string }) =>
  BRAND.supportEmail ? (
    <>
      {start} <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a>
    </>
  ) : (
    <>{start === "Write to" ? "Reply to your receipt email" : "reply to your receipt email"}</>
  );

export function Thanks() {
  return (
    <Shell kicker="You're in" title={`Welcome to ${BRAND.product}.`}>
      <p className="lede">
        Your receipt and download link are on their way to your inbox. They usually arrive within a
        few minutes.
      </p>
      <ol className="plain-steps">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <span className="step-n">{i + 1}</span>
            <div>
              <b>{s.title}</b>
              <span>{s.body}</span>
            </div>
          </li>
        ))}
      </ol>
      <p>
        No email after ten minutes? Check your spam folder
        {BRAND.supportEmail ? (
          <>
            , then write to <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a> and
            we'll send it again.
          </>
        ) : (
          " and your promotions tab."
        )}
      </p>
    </Shell>
  );
}

export function Terms() {
  return (
    <Shell kicker="Legal" title="Terms of sale">
      <h2>What you're buying</h2>
      <p>
        A digital download: {OFFER.skillCount} Claude skill files and {OFFER.bonusCount} bonus skill
        files, for your own business use.
      </p>
      <h2>What you can do with them</h2>
      <p>
        Use the skills to write emails for your own offers and your clients' offers. Please don't
        resell or share the skill files themselves.
      </p>
      <h2>No promised results</h2>
      <p>
        The skills write emails. They don't promise sales, income or open rates. Results depend on
        your offer, your list and how you use what the skills write.
      </p>
      <h2>Third-party tools</h2>
      <p>
        The skills run inside Claude, which is made by Anthropic. {BRAND.name} is not part of
        Anthropic, and your use of Claude follows Anthropic's own terms.
      </p>
      <h2>Contact</h2>
      <p>
        {BRAND.legalName || BRAND.name}
        {BRAND.supportEmail && (
          <>
            {" · "}
            <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a>
          </>
        )}
      </p>
    </Shell>
  );
}

export function Privacy() {
  return (
    <Shell kicker="Legal" title="Privacy">
      <h2>What we collect</h2>
      <p>
        Your first name and email when you start checkout, and the payment details you enter on our
        checkout page, which our payment provider handles.
      </p>
      <h2>Why</h2>
      <p>To send your download, your receipt and updates about the product you bought.</p>
      <h2>Your choices</h2>
      <p>
        Every email has an unsubscribe link. To see or delete what we hold about you, <Write />.
      </p>
    </Shell>
  );
}

export function Refund() {
  return (
    <Shell kicker="Legal" title="Refunds">
      <p className="lede">
        If {BRAND.product} isn't for you, write to us within {OFFER.refundDays} days of buying and
        we'll refund every cent.
      </p>
      <p>
        <Write start="Write to" />
        {BRAND.supportEmail && " from the email you bought with"}. You don't need to give a reason.
      </p>
    </Shell>
  );
}
