import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Layout, Split } from "@/site/Layout";
import { ContactForm } from "@/site/LeadForm";

/** Only the contact details filled in on src/brand.ts. */
const DIRECT = [
  { label: "Email", text: BRAND.email, href: `mailto:${BRAND.email}` },
  {
    label: "Phone",
    text: BRAND.phone,
    href: `tel:${BRAND.phone.replace(/[^0-9+]/g, "")}`,
  },
  { label: "Instagram", text: BRAND.instagram, href: BRAND.instagramUrl },
].filter((d) => d.text && d.href);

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
      <Split kicker="Send a note" title="We read every one">
        <ContactForm />
      </Split>
      {DIRECT.length > 0 && (
        <Split kicker="Other ways in" title="Direct details" tone="blush">
          <ol className="sa-rows">
            {DIRECT.map((d) => (
              <li key={d.label}>
                <div>
                  <h3 className="sa-h3">{d.label}</h3>
                  <a className="sa-link" href={d.href}>
                    {d.text}
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </Split>
      )}
    </Layout>
  );
}
