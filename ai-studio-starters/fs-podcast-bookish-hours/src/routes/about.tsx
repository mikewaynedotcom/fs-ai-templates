import { createFileRoute, Link } from "@tanstack/react-router";
import Layout from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <div className="wrap" style={{ padding: "72px 0 24px" }}>
        <div className="eyebrow">{BRAND.host ? "About the host" : "About the show"}</div>
        <h1 className="display h-xl" style={{ margin: "10px 0 0", maxWidth: "12ch" }}>
          {BRAND.host || "Read slowly, talk freely."}
        </h1>
      </div>
      <section className="wrap split" style={{ paddingBottom: 88, alignItems: "start" }}>
        <Photo
          name="reader-armchair.webp"
          alt="A woman reading in an armchair by lamp light"
          style={{ aspectRatio: "4/5" }}
        />
        <div>
          <p className="lede" style={{ maxWidth: "40ch" }}>
            Bookish Hours is a book club you can take on a walk. One book at a time, and good
            company while you read it.
          </p>
          <p className="muted">
            Finishing a great book with nobody to call about it is a small heartbreak. This show is
            the phone call. We say what we loved, admit what we skimmed, and leave room for you to
            disagree.
          </p>
          <div className="plate" style={{ marginTop: 40, maxWidth: 440 }}>
            <span className="corner c1" />
            <span className="corner c2" />
            <span className="corner c3" />
            <span className="corner c4" />
            <div className="plate-label">How the show works</div>
            <ol style={{ margin: "16px 0 0", paddingLeft: 20, display: "grid", gap: 8 }}>
              <li>We pick a book and tell you early, so the library has time.</li>
              <li>We talk it through a few chapters at a time.</li>
              <li>Members meet live once everyone has reached the last page.</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <Photo
            name="shelf-plant.webp"
            alt="A shelf of well-worn books beside a small trailing plant"
            loading="lazy"
          />
          <div>
            <h2 className="display h-md">Want to talk books on the show?</h2>
            <p className="muted">
              Authors, translators, librarians and readers with a story are all welcome.
            </p>
            <Link to="/contact" className="btn">
              Pitch an episode
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
