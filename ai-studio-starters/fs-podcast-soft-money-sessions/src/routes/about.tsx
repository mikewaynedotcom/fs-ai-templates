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
            <p className="sm-eyebrow">{BRAND.host ? "About the host" : "About the show"}</p>
            <h1 className="sm-display sm-h1" style={{ margin: "22px 0 28px" }}>
              {BRAND.host || "Room to talk about money."}
            </h1>
            <p className="sm-lede">
              Soft Money Sessions is a podcast for women who want to understand their money without
              being rushed, sold to or made to feel behind.
            </p>
          </div>
          <Photo
            name="host-desk.webp"
            alt="A woman at a sunlit desk with paper notes"
            className="sm-hero-photo"
          />
        </div>
      </section>
      <section className="sm-section">
        <div className="sm-wrap sm-split">
          <div>
            <p className="sm-eyebrow">Why this show</p>
            <h2 className="sm-display sm-h2" style={{ marginTop: 12 }}>
              A lot of money advice is loud. This show is quiet on purpose.
            </h2>
          </div>
          <div>
            <Rule />
            <p style={{ fontSize: 19, marginTop: 28 }}>
              Many of us learned about money by overhearing it. A tense phone call, a bill left on
              the counter, a subject that changed when we walked in. This show opens that
              conversation again and gives it time.
            </p>
            <p style={{ color: "var(--sm-muted)" }}>
              It is for the woman who pays every bill and still feels unsure. She should finish an
              episode a little calmer, and clear about one thing she can do.
            </p>
            <div className="sm-rows" style={{ marginTop: 40 }}>
              <div className="sm-row">
                <span className="sm-num">01</span>
                <div>
                  <b>Plain words</b>
                  <p>Every money term gets explained the first time somebody says it.</p>
                </div>
              </div>
              <div className="sm-row">
                <span className="sm-num">02</span>
                <div>
                  <b>General education</b>
                  <p>
                    The show shares ideas and experience. For advice about your own accounts, talk
                    with a licensed professional.
                  </p>
                </div>
              </div>
              <div className="sm-row">
                <span className="sm-num">03</span>
                <div>
                  <b>Your questions, too</b>
                  <p>Listeners can send in the question they would rather not ask out loud.</p>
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
