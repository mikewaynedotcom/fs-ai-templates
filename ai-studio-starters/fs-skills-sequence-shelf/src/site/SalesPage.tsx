// The sales page. Section order: offer bar, hero, before/after, demo, offer card,
// numbers, what's inside (flip cards), bonuses, the problem, the fix (matcher),
// old way vs new way, how it works, founder letter, who it's for, buyer messages,
// why now, questions, final call, footer. Copy lives in content.ts and brand.ts.
import { useEffect, useRef, useState } from "react";
import {
  BRAND,
  BUYER_MESSAGES,
  BUYER_QUOTE,
  DEMO_VIDEO_URL,
  HAS_LATER_PRICE,
  OFFER,
  money,
} from "@/brand";
import { BONUSES, FAQ, FOR_YOU, MATCHER, NOT_FOR_YOU, SKILLS, STEPS, type Skill } from "./content";
import {
  BeforeAfter,
  FileStack,
  NewWayArt,
  OldWayArt,
  PriceTag,
  ShelfBox,
  StepArt,
  WrongSlot,
} from "./Art";
import { CheckoutProvider, useCheckout } from "./Checkout";
import { DemoChat } from "./DemoChat";
import { Footer } from "./Footer";
import { useCountUp, useInView } from "./hooks";
import "./theme.css";
import "./site.css";

const perSkill = OFFER.price / OFFER.skillCount;

export default function SalesPage() {
  return (
    <CheckoutProvider>
      <div className="ss">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <p className="offerbar">
          All {OFFER.skillCount} skills for {money(OFFER.price)}.{" "}
          {HAS_LATER_PRICE
            ? `First ${OFFER.foundingSeats} buyers only, then ${money(OFFER.laterPrice)}.`
            : `One payment, plus ${OFFER.bonusCount} bonus skills.`}
        </p>
        <main id="main">
          <Hero />
          <section className="wrap sec-tight" aria-label="Before and after">
            <BeforeAfter />
          </section>
          <Demo />
          <OfferCard />
          <Numbers />
          <Inside />
          <Bonuses />
          <Problem />
          <Fix />
          <Compare />
          <Steps />
          <Founder />
          <Fit />
          {BUYER_MESSAGES.length > 0 && <Messages />}
          <WhyNow />
          <Questions />
          <FinalCall />
        </main>
        <Footer />
        <StickyBar />
      </div>
    </CheckoutProvider>
  );
}

function Cta({
  from,
  label = "Get instant access",
  sub,
  className = "",
}: {
  from: string;
  label?: string;
  sub?: string;
  className?: string;
}) {
  const open = useCheckout();
  return (
    <button
      type="button"
      className={`btn ${sub ? "btn-stack" : ""} ${className}`}
      onClick={() => open({ from })}
    >
      <span className="btn-main">
        {label} <span aria-hidden="true">→</span>
      </span>
      {sub && <span className="btn-sub">{sub}</span>}
    </button>
  );
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`kicker ${light ? "kicker-light" : ""}`}>{children}</p>;
}

function Hero() {
  return (
    <header className="hero wrap">
      <p className="mark">
        <span className="mark-dot" aria-hidden="true" />
        {BRAND.name}
      </p>
      <h1>
        Every email has a job. <mark className="hl hl-sweep">Write the right one.</mark>
      </h1>
      <p className="hero-sub">
        {OFFER.skillCount} Claude skills. Each one writes a different email sequence for your offer,
        in one sitting.
      </p>
      <p className="hero-q">New subscribers? A launch next month? A list that went quiet?</p>
      <p className="hero-body">
        Start with what's happening in your business. Pick the sequence that fits. The skill asks
        about your offer, then writes every email with you.
      </p>
      <Cta
        from="hero"
        label="Get the sequence your list needs"
        sub={`Instant access for ${money(OFFER.price)}`}
        className="btn-hero"
      />
      <ul className="trust" aria-label="What you get">
        <li>One payment</li>
        <li>Instant download</li>
        <li>Works in Claude</li>
        <li>{OFFER.refundDays}-day money back</li>
      </ul>
      {BUYER_QUOTE && <p className="proof-slot">{BUYER_QUOTE}</p>}
    </header>
  );
}

function Demo() {
  return (
    <section className="wrap sec" aria-labelledby="demo-h">
      <Kicker>Watch one work</Kicker>
      <h2 id="demo-h" className="h2 center">
        One skill. One welcome sequence. Written in Claude.
      </h2>
      <figure className="demo">
        <div className="demo-frame">
          {DEMO_VIDEO_URL ? (
            <video src={DEMO_VIDEO_URL} controls playsInline preload="metadata" />
          ) : (
            <DemoChat />
          )}
        </div>
        {!DEMO_VIDEO_URL && (
          <figcaption>
            An illustration of the Welcome sequence skill, writing for a meal-prep planner.
          </figcaption>
        )}
      </figure>
      <div className="demo-after">
        <p className="big-lines">
          That's one skill.
          <br />
          There are {OFFER.skillCount}.
          <br />
          <mark className="hl">Each one writes a different sequence.</mark>
        </p>
        <p className="why">
          <b>Why {OFFER.skillCount}?</b>
          <br />
          Because a welcome email and a last-day launch email have different jobs, and a list
          notices when you send the wrong one.
        </p>
      </div>
    </section>
  );
}

function OfferCard() {
  return (
    <section className="wrap sec" aria-labelledby="offer-h">
      <div className="offer">
        <div className="offer-art">
          <ShelfBox />
        </div>
        <div className="offer-body">
          <h2 id="offer-h" className="offer-title">
            {BRAND.product}
          </h2>
          <p className="offer-lines">
            {OFFER.skillCount} Claude skills.
            <br />
            Each one writes a different email sequence.
            <br />
            Plus {OFFER.bonusCount} bonus skills.
          </p>
          <p className="price">
            <span className="price-n">{money(OFFER.price)}</span>
            <span className="price-l">founding member price</span>
          </p>
          <p className="price-note">
            {HAS_LATER_PRICE
              ? `Goes to ${money(OFFER.laterPrice)} after the first ${OFFER.foundingSeats} buyers.`
              : "One payment. The files are yours to keep."}
          </p>
          <Cta from="offer card" className="btn-block" />
          <Guarantee />
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <p className="guarantee">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path
          d="M12 2.5 4 5.5v6c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10v-6z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 12.2 11 14.6l4.8-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      If it isn't for you, email us within {OFFER.refundDays} days and get every cent back.
    </p>
  );
}

function Numbers() {
  const { ref, seen } = useInView<HTMLDivElement>(0.4);
  const a = useCountUp(OFFER.skillCount, seen);
  const b = useCountUp(OFFER.bonusCount, seen);
  const c = useCountUp(perSkill, seen);
  const d = useCountUp(1, seen);
  const items: [string, string][] = [
    [String(Math.round(a)), "sequence skills"],
    [String(Math.round(b)), "bonus skills"],
    [`${OFFER.currency}${c.toFixed(perSkill % 1 ? 2 : 0)}`, "a skill"],
    [String(Math.round(d)), "sitting per sequence"],
  ];
  return (
    <section className="numbers" aria-label="The offer in numbers">
      <div className="wrap numbers-row" ref={ref}>
        {items.map(([n, l]) => (
          <div key={l} className="num">
            <span className="num-n">{n}</span>
            <span className="num-l">{l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillCard({
  s,
  i,
  show,
  picked,
}: {
  s: Skill;
  i: number;
  show: boolean;
  picked?: boolean;
}) {
  const Icon = s.icon;
  return (
    <li className={`flip ${show ? "is-in" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
      <div className="flip-inner">
        <article className={`skill ${picked ? "is-picked" : ""}`} aria-label={s.name}>
          <div className="skill-top">
            <span className="skill-n">{i + 1}</span>
            <Icon className="skill-icon" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h3>{s.name}</h3>
          <p className="skill-fits">{s.fits}</p>
          <ol className="skill-emails" aria-label="Emails in this sequence">
            {s.emails.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ol>
          <span className="chip-file">SKILL.md</span>
        </article>
        <div className="flip-back" aria-hidden="true">
          <span className="fb-n">{i + 1}</span>
          <span className="fb-l">Sequence skill</span>
          <span className="chip-file chip-file-hl">SKILL.md</span>
        </div>
      </div>
    </li>
  );
}

function Inside() {
  const { ref, seen } = useInView<HTMLUListElement>(0.12);
  return (
    <section className="wrap sec" aria-labelledby="inside-h">
      <Kicker>What's inside</Kicker>
      <h2 id="inside-h" className="h2 center">
        {OFFER.skillCount} skills.{" "}
        <mark className="hl">{OFFER.skillCount} different sequences.</mark>
      </h2>
      <FileStack />
      <p className="lede center">
        Each card is one skill file.
        <br />
        It tells you when that sequence fits.
      </p>
      <ul className="skills" ref={ref}>
        {SKILLS.map((s, i) => (
          <SkillCard key={s.id} s={s} i={i} show={seen} />
        ))}
      </ul>
      <p className="after-cards">
        Each skill asks about your offer.
        <br />
        Then it writes that sequence, email by email.
      </p>
    </section>
  );
}

function Bonuses() {
  return (
    <section className="wrap sec" aria-labelledby="bonus-h">
      <Kicker>Plus {OFFER.bonusCount} bonus skills</Kicker>
      <h2 id="bonus-h" className="h2 center">
        Two more skills, on the house
      </h2>
      <div className="bonuses">
        {BONUSES.map((b, i) => (
          <article key={b.title} className="bonus">
            <span className="bonus-tag">Bonus {i + 1}</span>
            <h3>{b.title}</h3>
            <p>{b.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="wrap sec" aria-labelledby="prob-h">
      <Kicker>Why most emails get ignored</Kicker>
      <h2 id="prob-h" className="h2 center">
        Your list is fine. <mark className="hl">The sequence is wrong.</mark>
      </h2>
      <div className="prob">
        <div className="prob-copy">
          <p>
            Most email advice hands you one template.
            <br />
            The launch coach gives you launch emails.
            <br />
            The newsletter coach gives you newsletters.
          </p>
          <p>
            So you send what you were given.
            <br />
            Whatever is happening that week.
          </p>
          <p>
            Say someone joined your list this morning.
            <br />
            They get a "doors close tonight" email.
            <br />
            They don't know you yet, so they unsubscribe.
            <br />
            And you decide email doesn't work for you.
          </p>
          <p>
            That was the wrong sequence for the moment.
            <br />
            The email did exactly the job it was written for.
          </p>
        </div>
        <WrongSlot />
      </div>
      <blockquote className="pull">
        <p>Match the sequence to the moment, and the same list starts answering.</p>
      </blockquote>
    </section>
  );
}

function Fix() {
  const [pick, setPick] = useState<number | null>(null);
  const open = useCheckout();
  const chosen = pick === null ? null : SKILLS.find((s) => s.id === MATCHER.options[pick]!.skill);
  return (
    <section className="dark" aria-labelledby="fix-h">
      <div className="wrap sec">
        <Kicker light>The fix</Kicker>
        <h2 id="fix-h" className="h2 center on-dark">
          <span className="hl-text">The right sequence for the moment</span>, and the skill that
          writes it
        </h2>
        <div className="fix-copy">
          <p className="fix-lead">
            One skill for every kind of sequence.
            <br />
            You pick the one that fits.
          </p>
          <p>
            Look at what's happening in your business this week.
            <br />
            Pick the sequence that fits it.
            <br />
            Open that skill, and it writes the emails with you.
          </p>
          <p>Not sure which one fits? Ask the matcher below.</p>
        </div>
        <div className="matcher">
          <fieldset className="m-q">
            <legend>{MATCHER.question}</legend>
            <div className="m-opts">
              {MATCHER.options.map((o, i) => (
                <label key={o.label} className={`m-opt ${pick === i ? "is-on" : ""}`}>
                  <input
                    type="radio"
                    name="matcher"
                    checked={pick === i}
                    onChange={() => setPick(i)}
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
          <ul className="m-chips" aria-label={`The ${OFFER.skillCount} sequences`}>
            {SKILLS.map((s) => (
              <li key={s.id} className={chosen?.id === s.id ? "is-on" : ""}>
                {s.short}
              </li>
            ))}
          </ul>
          <div className="m-result" aria-live="polite">
            {chosen ? (
              <>
                <p className="m-res-k">Start with</p>
                <p className="m-res-name">The {chosen.name.toLowerCase()}</p>
                <p className="m-res-fits">{chosen.fits}</p>
                <p className="m-res-emails">{chosen.emails.join("  →  ")}</p>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => open({ from: "matcher", skill: chosen.id })}
                >
                  Get this skill and the other {OFFER.skillCount - 1}{" "}
                  <span aria-hidden="true">→</span>
                </button>
              </>
            ) : (
              <p className="m-hint">Tap an answer.</p>
            )}
          </div>
        </div>
        <div className="center">
          <Cta from="the fix" className="btn-wide" />
        </div>
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className="wrap sec" aria-labelledby="cmp-h">
      <h2 id="cmp-h" className="h2 center">
        The old way, and <mark className="hl">the shelf way</mark>
      </h2>
      <div className="cmp">
        <div className="cmp-col cmp-old">
          <OldWayArt />
          <h3>The old way</h3>
          <ol>
            <li>Buy a template pack built for one kind of email.</li>
            <li>Bend it to fit whatever is happening.</li>
            <li>Start over when nobody replies.</li>
          </ol>
        </div>
        <div className="cmp-col cmp-new">
          <NewWayArt />
          <h3>The shelf way</h3>
          <ol>
            <li>Monday, pick the sequence that fits this week.</li>
            <li>Answer the skill's questions about your offer.</li>
            <li>By lunch, every email in it is written.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="wrap sec" aria-labelledby="steps-h">
      <h2 id="steps-h" className="h2 center">
        How a skill works, in {STEPS.length} steps
      </h2>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step">
            <StepArt n={i} />
            <h3>
              <span className="step-n">{i + 1}</span>
              {s.title}
            </h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Founder() {
  const { name, role, photo, stats } = BRAND.founder;
  return (
    <section className="wrap sec" aria-labelledby="founder-h">
      <div className={`founder ${photo ? "" : "founder-solo"}`}>
        {photo && (
          <figure className="founder-photo">
            <img src={photo} alt={name || BRAND.name} />
            <figcaption>
              <b>{name || BRAND.name}</b>
              {role && <span>{role}</span>}
            </figcaption>
          </figure>
        )}
        <div className="letter">
          <h2 id="founder-h" className="h2">
            Why {name ? "I" : "we"} made {BRAND.product}
          </h2>
          <p>
            Most email advice starts with a template. You open it, change the name of the offer and
            send it, whether or not it fits the week you're having.
          </p>
          <p>A better place to start is a question:</p>
          <p className="letter-q">
            What is happening on my list right now, and which emails does that moment need?
          </p>
          <p>
            That question is how the shelf is organized. Each kind of sequence has its own Claude
            skill. You pick the moment you're in, and the skill writes the emails with you.
          </p>
          <p className="sig">
            {name || BRAND.name}
            {role && <span>{role}</span>}
          </p>
        </div>
      </div>
      {stats.length > 0 && (
        <dl className="founder-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

function Fit() {
  return (
    <section className="wrap sec" aria-labelledby="fit-h">
      <h2 id="fit-h" className="h2 center">
        Who it's for, and who it isn't for
      </h2>
      <div className="fit">
        <div className="fit-col fit-yes">
          <h3>It's for you if:</h3>
          <ul>
            {FOR_YOU.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="fit-col fit-no">
          <h3>It isn't for you if:</h3>
          <ul>
            {NOT_FOR_YOU.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="lede center">
        Not sure which emails to send next? Get all {OFFER.skillCount} skills for{" "}
        {money(OFFER.price)} and write the right sequence this week.
      </p>
      <div className="center">
        <Cta from="who it's for" className="btn-wide" />
      </div>
    </section>
  );
}

function Messages() {
  return (
    <section className="wrap sec" aria-labelledby="msg-h">
      <Kicker>Buyer messages</Kicker>
      <h2 id="msg-h" className="h2 center">
        What buyers are saying
      </h2>
      <div className="msgs">
        {BUYER_MESSAGES.map((m, i) => (
          <figure key={m.src} className={`msg msg-${i % 3 === 0 ? "tall" : "short"}`}>
            <img src={m.src} alt={m.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  );
}

function WhyNow() {
  return (
    <section className="wrap sec" aria-labelledby="now-h">
      <Kicker>Why now</Kicker>
      <h2 id="now-h" className="h2 center">
        {money(perSkill)} a skill, <mark className="hl">for founding members</mark>
      </h2>
      <div className="now">
        <div>
          <p className="lede">
            {HAS_LATER_PRICE
              ? `The first ${OFFER.foundingSeats} buyers get all ${OFFER.skillCount} skills for ${money(OFFER.price)}.`
              : `You get all ${OFFER.skillCount} skills for ${money(OFFER.price)}.`}
            <br />
            The {OFFER.bonusCount} bonus skills come with them.
            {HAS_LATER_PRICE && (
              <>
                <br />
                After that, the price goes to {money(OFFER.laterPrice)}.
              </>
            )}
          </p>
          <p className="lede">
            If one sequence gets one reply from a buyer, the {money(OFFER.price)} is covered.
          </p>
        </div>
        <PriceTag />
      </div>
      <div className="center">
        <Cta from="why now" className="btn-wide" />
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="wrap sec narrow" aria-labelledby="faq-h">
      <h2 id="faq-h" className="h2 center">
        Questions
      </h2>
      <div className="faq">
        {FAQ.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>
              {f.q}
              <span className="faq-sign" aria-hidden="true" />
            </summary>
            <p>
              {f.a
                .replaceAll("{refundDays}", String(OFFER.refundDays))
                .replaceAll("{brandName}", BRAND.name)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section className="wrap sec" aria-labelledby="final-h" id="final">
      <div className="final">
        <h2 id="final-h" className="h2 center">
          Send the emails your list is waiting for
        </h2>
        <p className="lede center">
          Without buying another template pack.
          <br />
          Even if you've never written a launch.
        </p>
        <div className="final-grid">
          <ShelfBox />
          <div>
            <p className="final-lines">
              {OFFER.skillCount} skills. {OFFER.skillCount} sequences. Plus {OFFER.bonusCount} bonus
              skills.
              <br />
              <b>{money(OFFER.price)} for founding members.</b>
            </p>
            <p className="final-lines">
              You stop guessing which email to send.
              <br />
              You pick the sequence, and you write it.
            </p>
            <Cta from="final" className="btn-block" />
            <Guarantee />
          </div>
        </div>
      </div>
      <div className="ps">
        <p>
          <b>P.S.</b> Most emails get ignored because they're the wrong sequence for the moment.{" "}
          {BRAND.product} gives you a skill for each kind of sequence, so you send the one your list
          needs this week.
        </p>
        <p>
          <b>P.P.S.</b> If it isn't for you, write to us within {OFFER.refundDays} days for a full
          refund.
          {HAS_LATER_PRICE &&
            ` The ${money(OFFER.price)} price is for the first ${OFFER.foundingSeats} buyers.`}
        </p>
        <Cta from="p.s." />
      </div>
    </section>
  );
}

function StickyBar() {
  const [show, setShow] = useState(false);
  const raf = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const hero = document.querySelector(".btn-hero");
        const final = document.getElementById("final");
        const past = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 600;
        const atEnd = final ? final.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
        setShow(past && !atEnd);
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={`sticky ${show ? "is-on" : ""}`} aria-hidden={!show}>
      <p>
        <b>{BRAND.product}</b>
        <span>
          {money(OFFER.price)} ·{" "}
          {HAS_LATER_PRICE ? `then ${money(OFFER.laterPrice)}` : "one payment"}
        </span>
      </p>
      <StickyCta tabbable={show} />
    </div>
  );
}
function StickyCta({ tabbable }: { tabbable: boolean }) {
  const open = useCheckout();
  return (
    <button
      type="button"
      className="btn btn-sm"
      tabIndex={tabbable ? 0 : -1}
      onClick={() => open({ from: "sticky bar" })}
    >
      Get access <span aria-hidden="true">→</span>
    </button>
  );
}
