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
          About the host
          <i>{BRAND.host}</i>
        </p>
        <div className="sw-main">
          <h1>
            I needed a <em>slower</em> show, so I made one.
          </h1>
          <p className="sw-lede">
            Placeholder bio. Write two or three sentences in your own voice about who you are, what
            season of life you are in, and why rest and faith became the thing you talk about.
          </p>
          <p>
            Placeholder. Share the moment that started this show. Keep it honest and specific.
            Listeners stay for the person, so let them meet you here.
          </p>
          <p>
            Placeholder. Say who the show is for: women juggling work, family, care and church, who
            want a quiet half hour that asks nothing of them.
          </p>
        </div>
        <div className="sw-aside">
          <Arch caption="Add your own portrait here." narrow>
            <Photo
              name="tea-journal.webp"
              alt="Placeholder portrait: a woman with tea and a journal"
            />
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
          <p>Sometimes a guest, sometimes just me. Always unhurried.</p>
          <h3 style={{ marginTop: "2rem" }}>One small practice to try this week</h3>
          <p>Something you can do in five quiet minutes, between everything else.</p>
        </div>
      </section>
      <section className="sw-row">
        <p className="sw-note">Credentials</p>
        <div className="sw-main">
          <div className="sw-ph">
            Add real details here: your ministry, training, books or past work. Leave it out if it
            doesn't apply.
          </div>
          <Link to="/contact" className="sw-link">
            Invite {BRAND.host} to speak
          </Link>
        </div>
      </section>
    </Layout>
  );
}
