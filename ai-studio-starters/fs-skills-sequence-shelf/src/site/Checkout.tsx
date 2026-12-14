// The checkout step every "Get instant access" button opens.
// 1. Saves the buyer's name and email as a lead (AI Studio Cloud, or this browser in demo mode).
// 2. Sends them to CHECKOUT.url in src/brand.ts. With no url set, it shows a confirmation instead.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { BRAND, CHECKOUT, OFFER, money } from "@/brand";
import { submitLead } from "@/lib/leads";
import { SKILLS } from "./content";

type OpenArgs = { from: string; skill?: string };
const Ctx = createContext<(a: OpenArgs) => void>(() => undefined);
export const useCheckout = () => useContext(Ctx);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [args, setArgs] = useState<OpenArgs | null>(null);
  const open = useCallback((a: OpenArgs) => setArgs(a), []);
  return (
    <Ctx.Provider value={open}>
      {children}
      {args && <CheckoutDialog args={args} onClose={() => setArgs(null)} />}
    </Ctx.Provider>
  );
}

function checkoutHref(email: string) {
  if (!CHECKOUT.url) return "";
  try {
    const u = new URL(CHECKOUT.url, window.location.href);
    if (CHECKOUT.emailParam) u.searchParams.set(CHECKOUT.emailParam, email);
    return u.toString();
  } catch {
    return CHECKOUT.url;
  }
}

function CheckoutDialog({ args, onClose }: { args: OpenArgs; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const first = useRef<HTMLInputElement | null>(null);
  const box = useRef<HTMLDivElement | null>(null);
  const skill = SKILLS.find((s) => s.id === args.skill);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    first.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && box.current) {
        const f = box.current.querySelectorAll<HTMLElement>("button, input, a[href]");
        const list = Array.from(f).filter((x) => !x.hasAttribute("disabled"));
        if (!list.length) return;
        const a = list[0]!;
        const z = list[list.length - 1]!;
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [onClose]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    if (!name.trim()) return setErr("Please add your first name.");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setErr("Please check your email address.");
    setBusy(true);
    try {
      await submitLead({
        kind: "checkout",
        pipeline: "sales",
        name: name.trim(),
        email: email.trim(),
        status: "started",
        source: "sales page",
        details: {
          product: BRAND.product,
          price_shown: money(OFFER.price),
          button: args.from,
          ...(skill ? { picked_sequence: skill.name } : {}),
        },
      });
      const href = checkoutHref(email.trim());
      if (href) {
        window.location.assign(href);
        return;
      }
      setDone(true);
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ck-scrim" onMouseDown={onClose}>
      <div
        ref={box}
        className="ck"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ck-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button type="button" className="ck-x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
        {done ? (
          <div className="ck-done" aria-live="polite">
            <p className="ck-kicker">You're on the list</p>
            <h2 id="ck-title">Check your inbox, {name.trim().split(" ")[0]}.</h2>
            <p>
              We saved your spot at the founding price. Your checkout link is on its way to{" "}
              <b>{email.trim()}</b>.
            </p>
            <button type="button" className="btn btn-sm" onClick={onClose}>
              Back to the page
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="ck-kicker">
              {BRAND.product} · {money(OFFER.price)}
            </p>
            <h2 id="ck-title">Where should we send your access?</h2>
            {skill && (
              <p className="ck-pick">
                You picked the <b>{skill.name.toLowerCase()}</b>. All {OFFER.skillCount} skills come
                with it.
              </p>
            )}
            <label className="ck-field">
              <span>First name</span>
              <input
                ref={first}
                autoComplete="given-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="ck-field">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <p className="ck-err" role="alert">
              {err}
            </p>
            <button type="submit" className="btn btn-block" disabled={busy}>
              {busy ? "One moment..." : "Continue to secure checkout"}
              {!busy && <span aria-hidden="true">→</span>}
            </button>
            <p className="ck-fine">
              Next you'll pay on our checkout page. {OFFER.refundDays}-day money-back promise.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
