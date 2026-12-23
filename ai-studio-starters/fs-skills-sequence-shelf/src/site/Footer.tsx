import { Link } from "@tanstack/react-router";
import { BRAND } from "@/brand";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>
          These skills write emails for your offer. They don't promise sales or income. Your offer
          and your list do the selling.
        </p>
        <p>Claude is made by Anthropic. {BRAND.name} is not part of Anthropic.</p>
        <p className="foot-links">
          <span>
            © {BRAND.year} {BRAND.legalName || BRAND.name}
          </span>
          <Link to="/terms">Terms</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/refund">Refunds</Link>
          {BRAND.supportEmail && <a href={`mailto:${BRAND.supportEmail}`}>{BRAND.supportEmail}</a>}
        </p>
      </div>
    </footer>
  );
}
