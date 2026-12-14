import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Layout, Split } from "@/site/Layout";
import { ContactForm } from "@/site/LeadForm";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <header className="sa-page-hero">
        <div>
          <p className="sa-kicker">Contact</p>
          <h1 className="sa-display">Write to the show.</h1>
        </div>
        <p className="sa-lede">
          Guest pitches, sponsor questions, speaking requests and kind notes all land in the same
          inbox. Pick a reason so your note reaches the right pile.
        </p>
      </header>
      <Split kicker="Send a note" title="We reply within a week">
        <ContactForm />
      </Split>
      <Split kicker="Other ways in" title="Direct details" tone="blush">
        <ol className="sa-rows">
          <li>
            <div>
              <h3 className="sa-h3">Email</h3>
              <a className="sa-link" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
              </a>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">Phone</h3>
              <a className="sa-link" href={`tel:${BRAND.phone.replace(/[^0-9+]/g, "")}`}>
                {BRAND.phone}
              </a>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">Instagram</h3>
              <a className="sa-link" href={BRAND.instagramUrl}>
                {BRAND.instagram}
              </a>
            </div>
          </li>
        </ol>
      </Split>
    </Layout>
  );
}
