import { createFileRoute } from "@tanstack/react-router";
import { Layout, Wave } from "@/site/Layout";
import { LeadForm } from "@/site/LeadForm";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: `Contact · ${BRAND.name}` }] }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
      <section className="lb-page-head">
        <p className="lb-kicker">Contact</p>
        <h1 className="lb-display lb-display-sm">Write to the show.</h1>
        <p className="lb-lede">
          Pitch a guest, ask about sponsoring, book a talk, or just say hello. Every note gets read.
        </p>
      </section>
      <Wave className="lb-rule" />
      <section className="lb-split">
        <aside className="lb-aside">
          {(BRAND.email || BRAND.phone) && <p className="lb-label">Direct</p>}
          {BRAND.email && (
            <p>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </p>
          )}
          {BRAND.phone && <p>{BRAND.phone}</p>}
          <p className="lb-label">Guest pitches</p>
          <p>
            Tell us her story in a few lines: what she did before, what she does now, and the age
            she made the change.
          </p>
        </aside>
        <LeadForm
          reasons={[
            { value: "guest", label: "Be a guest" },
            { value: "sponsor", label: "Sponsor the show" },
            { value: "speaking", label: "Speaking" },
            { value: "general", label: "General" },
          ]}
        />
      </section>
    </Layout>
  );
}
