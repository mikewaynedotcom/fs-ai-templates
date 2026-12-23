import { useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { FIRST, LISTINGS, findListing } from "./listings";
import { ListingLine } from "./TransitMap";

/**
 * The printable card agents stand by the door, set like an enamel station sign. The QR image
 * comes from api.qrserver.com; any QR generator works, as long as it encodes the open-house
 * link shown under the code.
 */
export default function QrCard() {
  const [slug, setSlug] = useState(FIRST?.slug ?? "");
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const listing = findListing(slug) ?? FIRST;
  if (!listing) return null;
  const link = `${origin}/?openhouse=${listing.slug}`;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=480x480&margin=0&color=14213D&bgcolor=F7F4EC&data=${encodeURIComponent(link)}`;

  return (
    <div className="sk-qr">
      <div className="sk-qr__controls">
        <div className="sk-field">
          <label htmlFor="qr-listing">Make a card for</label>
          <select id="qr-listing" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {LISTINGS.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.title}, {l.neighborhood}
              </option>
            ))}
          </select>
        </div>
        <p className="sk-hint">
          The code opens{" "}
          <span className="sk-mono">
            {origin ? link.replace(/^https?:\/\//, "") : `/?openhouse=${listing.slug}`}
          </span>
          . Print it on heavy card stock and stand it by the door. A tablet open to the same link
          works too.
        </p>
        <div className="sk-qr__actions">
          <button type="button" className="sk-btn sk-btn--solid" onClick={() => window.print()}>
            Print this card
          </button>
          <a className="sk-textlink" href={`?openhouse=${listing.slug}`}>
            Open the sign-in page
          </a>
        </div>
      </div>

      <article
        className={`sk-qrcard sk-qrcard--${listing.line}`}
        aria-label={`Printable open-house card for ${listing.title}`}
      >
        <div className="sk-qrcard__plate">
          <span className="sk-qrcard__brand">{BRAND.name}</span>
          <span className="sk-qrcard__h">Open house</span>
          <span className="sk-qrcard__hood">{listing.neighborhood}</span>
        </div>
        <div className="sk-qrcard__body">
          <div className="sk-qrcard__code">
            {origin ? (
              <img
                src={qr}
                width={220}
                height={220}
                alt={`QR code that opens the sign-in page for ${listing.title}`}
              />
            ) : (
              <div className="sk-qrcard__wait" />
            )}
          </div>
          <div className="sk-qrcard__text">
            <p className="sk-qrcard__welcome">Welcome in. Scan to sign in.</p>
            <p className="sk-qrcard__how">
              Point your phone camera at the code. You'll get the listing by email and can book a
              private showing.
            </p>
            <p className="sk-qrcard__home">
              {listing.title} · {listing.beds} bed · {listing.baths} bath
              <br />
              Hosted by {listing.agent}
            </p>
          </div>
        </div>
        <div className="sk-qrcard__line">
          <ListingLine line={listing.line} neighborhood={listing.neighborhood} />
        </div>
      </article>
    </div>
  );
}
