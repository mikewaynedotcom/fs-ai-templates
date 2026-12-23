import { createFileRoute, Link } from "@tanstack/react-router";
import Layout, { Arch } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <section className="sw-row">
        <p className="sw-note">
          About the show
          <i>{BRAND.host ? `Hosted by ${BRAND.host}` : "Faith and rest"}</i>
        </p>
        <div className="sw-main">
          <h1>
            A <em>slower</em> show for full days.
          </h1>
          <p className="sw-lede">
            Still Water is a podcast about faith and rest for women who carry a lot, at home and at
            church and everywhere in between.
          </p>
          <p>
            Many of us can keep a whole household fed and still go days without sitting down to
            pray. The love is there. The quiet is what's missing.
          </p>
          <p>
            So this show makes some. Press play while the laundry turns or the car warms up, and let
            somebody else read the verse to you.
          </p>
        </div>
        <div className="sw-aside">
          <Arch narrow>
            <Photo name="tea-journal.webp" alt="A woman with a cup of tea and a journal" />
          </Arch>
        </div>
      </section>
      <section className="sw-row">
        <p className="sw-note">
          What to expect
          <i>Each episode</i>
        </p>
        <div className="sw-main">
          <h3>A few verses, read slowly</h3>
          <p>We start in scripture and stay with one passage long enough to hear it.</p>
          <h3 style={{ marginTop: "2rem" }}>An honest conversation</h3>
          <p>Sometimes with a guest, and always unhurried.</p>
          <h3 style={{ marginTop: "2rem" }}>One small practice to try this week</h3>
          <p>Something you can do in five quiet minutes, between everything else.</p>
        </div>
      </section>
      <section className="sw-row">
        <p className="sw-note">Speaking</p>
        <div className="sw-main">
          <h3>Retreats and women's groups</h3>
          <p>
            If your church or group is planning a day about rest, send a note with the date and what
            you hope the women will take home.
          </p>
          <Link to="/contact" className="sw-link">
            Invite {BRAND.host || "the show"} to speak
          </Link>
        </div>
      </section>
    </Layout>
  );
}
