import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Rule } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="sm-hero">
        <div className="sm-wrap sm-hero-grid">
          <div>
            <p className="sm-eyebrow">About the host</p>
            <h1 className="sm-display sm-h1" style={{ margin: "22px 0 28px" }}>
              {BRAND.host}
            </h1>
            <p className="sm-lede">
              Placeholder bio. Two or three sentences on who you are, what you do for work and why
              you started a show about money for women.
            </p>
          </div>
          <Photo
            name="host-desk.webp"
            alt="The host at a sunlit desk with paper notes"
            className="sm-hero-photo"
          />
        </div>
      </section>
      <section className="sm-section">
        <div className="sm-wrap sm-split">
          <div>
            <p className="sm-eyebrow">Why this show</p>
            <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
              Money advice was loud. This show is quiet on purpose.
            </h2>
          </div>
          <div>
            <Rule />
            <p style={{ fontSize: 19, marginTop: 28 }}>
              Placeholder story. Tell the moment you decided money could be talked about without
              pressure. Keep it personal and specific.
            </p>
            <p style={{ color: "var(--sm-muted)" }}>
              Placeholder paragraph. Describe who the show is for and what a listener should feel
              after an episode.
            </p>
            <div className="sm-rows" style={{ marginTop: 40 }}>
              <div className="sm-row">
                <span className="sm-num">01</span>
                <div>
                  <b>Background</b>
                  <p>Add your training, field or years of work here.</p>
                </div>
              </div>
              <div className="sm-row">
                <span className="sm-num">02</span>
                <div>
                  <b>Where you've been featured</b>
                  <p className="sm-placeholder-note">
                    Add real features only. Leave this out if there are none yet.
                  </p>
                </div>
              </div>
              <div className="sm-row">
                <span className="sm-num">03</span>
                <div>
                  <b>Outside the show</b>
                  <p>One line about life away from the microphone.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sm-band">
        <div
          className="sm-wrap"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: 32,
            flexWrap: "wrap",
          }}
        >
          <h2 className="sm-display sm-h2" style={{ maxWidth: 720 }}>
            Have a story the show should hear?
          </h2>
          <Link
            to="/contact"
            className="sm-btn"
            style={{
              background: "var(--sm-brass)",
              borderColor: "var(--sm-brass)",
              color: "var(--sm-navy)",
            }}
          >
            Pitch an episode
          </Link>
        </div>
      </section>
    </Layout>
  );
}
