import { createFileRoute } from "@tanstack/react-router";
import Layout, { Mark, Stamp } from "@/site/Layout";
import LeadForm from "@/site/LeadForm";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <section className="wc-hero">
        <div className="wc-wrap wc-grid">
          <div className="wc-hero-text" style={{ gridColumn: "1 / span 9" }}>
            <p className="wc-eyebrow">
              <Stamp t="Contact" /> Guests, sponsors, speaking
            </p>
            <h1 className="wc-display" style={{ fontSize: "clamp(52px, 8vw, 128px)" }}>
              Write to the <Mark>field desk</Mark>.
            </h1>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side wc-prose">
            <p>Pick a reason so your note reaches the right pile.</p>
            <p>
              {BRAND.email && <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>}
              {BRAND.email && BRAND.phone && <br />}
              {BRAND.phone}
            </p>
          </div>
          <div className="wc-main">
            <LeadForm
              source="contact"
              defaultReason="guest"
              submitLabel="Send message"
              reasons={[
                { value: "guest", label: "Be a guest" },
                { value: "sponsor", label: "Sponsor the show" },
                { value: "speaking", label: "Speaking" },
                { value: "general", label: "General" },
              ]}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
