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
        <div className="eyebrow">About the host</div>
        <h1 className="display h-xl" style={{ margin: "10px 0 0", maxWidth: "12ch" }}>
          {BRAND.host}
        </h1>
      </div>
      <section className="wrap split" style={{ paddingBottom: 88, alignItems: "start" }}>
        <Photo
          name="reader-armchair.webp"
          alt="The host reading by lamp light"
          style={{ aspectRatio: "4/5" }}
        />
        <div>
          <p className="lede" style={{ maxWidth: "40ch" }}>
            Write two or three sentences here about who you are and why you started the show. Keep
            it warm and specific.
          </p>
          <p className="muted">
            This is placeholder copy. Tell listeners the first book that made you a reader, what you
            read on a slow Sunday, and the kind of conversation they can expect each week.
          </p>
          <div className="plate" style={{ marginTop: 40, maxWidth: 440 }}>
            <span className="corner c1" />
            <span className="corner c2" />
            <span className="corner c3" />
            <span className="corner c4" />
            <div className="plate-label">How the show works</div>
            <ol style={{ margin: "16px 0 0", paddingLeft: 20, display: "grid", gap: 8 }}>
              <li>We announce a book on the first of the month.</li>
              <li>Weekly episodes go chapter by chapter.</li>
              <li>Members meet live at the end of the month.</li>
            </ol>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div className="dashed">
            Add a real press mention or a listener note here, with permission.
          </div>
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
