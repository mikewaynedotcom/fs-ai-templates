import { useEffect, useState } from "react";
import { BRAND } from "@/brand";
import { FIRST, LISTINGS, findListing } from "./listings";

/**
 * The printable card agents stand by the door. The QR image comes from api.qrserver.com;
 * any QR generator works, as long as it encodes the open-house link shown under the code.
 */
export default function QrCard() {
  const [slug, setSlug] = useState(FIRST?.slug ?? "");
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const listing = findListing(slug) ?? FIRST;
  if (!listing) return null;
  const link = `${origin}/?openhouse=${listing.slug}`;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=480x480&data=${encodeURIComponent(link)}`;

  return (
    <div className="lv-qr">
      <div className="lv-qr__controls">
        <div className="lv-field">
          <label htmlFor="qr-listing">Card for</label>
          <select id="qr-listing" value={slug} onChange={(e) => setSlug(e.target.value)}>
            {LISTINGS.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.title}, {l.neighborhood}
              </option>
            ))}
          </select>
        </div>
        <p className="lv-hint">
          The code opens{" "}
          <span className="lv-mono">
            {origin ? link.replace(/^https?:\/\//, "") : `/?openhouse=${listing.slug}`}
          </span>
          . Print it on heavy card stock and stand it by the door. A tablet open to the same link
          works as well.
        </p>
        <div className="lv-qr__actions">
          <button type="button" className="lv-btn lv-btn--solid" onClick={() => window.print()}>
            Print this card
          </button>
          <a className="lv-textlink" href={`?openhouse=${listing.slug}`}>
            Open the guest book
          </a>
        </div>
      </div>

      <article className="lv-qrcard" aria-label={`Printable open-house card for ${listing.title}`}>
        <p className="lv-smallcaps">{BRAND.name}</p>
        <h3 className="lv-qrcard__h">Welcome. Please sign the guest book.</h3>
        <div className="lv-qrcard__code">
          {origin ? (
            <img
              src={qr}
              width={240}
              height={240}
              alt={`QR code that opens the guest book for ${listing.title}`}
            />
          ) : (
            <div className="lv-qrcard__wait" />
          )}
        </div>
        <p className="lv-qrcard__how">
          Point your phone camera at the code. We'll email you the listing sheet and you can book a
          private showing.
        </p>
        <p className="lv-label lv-label--center">
          <span className="lv-smallcaps">{listing.title}</span>
          <span>
            {listing.neighborhood} · {listing.beds} bed · {listing.baths} bath
          </span>
          <span>Hosted by {listing.agent}</span>
        </p>
      </article>
    </div>
  );
}
