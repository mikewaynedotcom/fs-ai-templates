import { createFileRoute } from "@tanstack/react-router";
import Layout, { Mark, Stamp } from "@/site/Layout";
import LeadForm from "@/site/LeadForm";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/sponsors")({
  head: () => ({ meta: [{ title: `Sponsors · ${BRAND.name}` }] }),
  component: Sponsors,
});

function Sponsors() {
  return (
    <Layout>
      <section className="wc-hero">
        <div className="wc-wrap wc-grid">
          <div className="wc-hero-text" style={{ gridColumn: "1 / span 9" }}>
            <p className="wc-eyebrow">
              <Stamp t="Sponsors" /> Partner with the show
            </p>
            <h1 className="wc-display" style={{ fontSize: "clamp(52px, 8vw, 128px)" }}>
              Support <Mark>slow science</Mark>.
            </h1>
            <p className="wc-hero-lede">
              We work with a small number of sponsors whose work fits a curious, outdoors-minded
              audience. Reads are written and voiced by the host.
            </p>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Placements</p>
          </div>
          <div className="wc-main">
            <ol className="wc-index">
              <li>
                <Stamp t="00:00:30" />
                <div>
                  <h3>Opening read</h3>
                  <p>
                    A short host-read mention before the first question. Placeholder: set your rate.
                  </p>
                </div>
              </li>
              <li>
                <Stamp t="00:24:00" />
                <div>
                  <h3>Midpoint story</h3>
                  <p>A longer read placed at a natural pause in the conversation.</p>
                </div>
              </li>
              <li>
                <Stamp t="Season" />
                <div>
                  <h3>Season partner</h3>
                  <p>
                    Every episode in a season, plus a line in the transcript page and the
                    newsletter.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Current partners</p>
          </div>
          <div
            className="wc-main"
            style={{
              display: "grid",
              gap: 16,
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            }}
          >
            <div className="wc-ph">Your sponsor's logo</div>
            <div className="wc-ph">Your sponsor's logo</div>
          </div>
        </div>
      </section>
      <section className="wc-section">
        <div className="wc-wrap wc-grid">
          <div className="wc-side">
            <p className="wc-eyebrow">Ask for the media kit</p>
          </div>
          <div className="wc-main">
            <h2 className="wc-h2">Tell us about your brand.</h2>
            <LeadForm
              source="sponsors"
              defaultReason="sponsor"
              submitLabel="Request the media kit"
              reasons={[{ value: "sponsor", label: "Sponsor" }]}
              extra={[
                { name: "company", label: "Company" },
                { name: "timing", label: "When would you like to start?" },
              ]}
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
