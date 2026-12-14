import { createFileRoute, Link } from "@tanstack/react-router";
import { Band, Layout } from "@/site/Layout";
import { Photo } from "@/lib/Photo";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: `About · ${BRAND.name}` }] }),
  component: About,
});

function About() {
  return (
    <Layout>
      <Band time="19:00" label="The host">
        <div className="ns-split">
          <div>
            <p className="ns-eyebrow">{BRAND.hostRole}</p>
            <h1 className="ns-display ns-h2" style={{ fontSize: "clamp(2.6rem,6vw,5rem)" }}>
              Hi, I'm {BRAND.host}.
            </h1>
            <div className="ns-prose">
              <p>
                Placeholder bio. Write two or three short paragraphs about your years on nights, the
                unit you worked and why you started the show.
              </p>
              <p>
                Keep it in your own voice. Listeners want to know who is talking to them at 2 a.m.
              </p>
            </div>
          </div>
          <div className="ns-hero-photo">
            <Photo
              name="break-room.webp"
              className="ns-photo"
              alt="A nurse resting with headphones during a night shift break"
              loading="lazy"
            />
          </div>
        </div>
      </Band>
      <Band time="23:00" label="Why nights" alt>
        <h2 className="ns-display ns-h2">Why this show exists</h2>
        <div className="ns-prose">
          <p>
            Night workers carry a lot quietly. The show makes room to talk about it with people who
            understand the schedule.
          </p>
          <p>Every guest has worked the hours. Nothing is scripted to sound polished.</p>
        </div>
      </Band>
      <Band time="03:00" label="Credentials">
        <h2 className="ns-display ns-h2">Background</h2>
        <div className="ns-placeholder">
          Add your real credentials, training and where you've worked
        </div>
      </Band>
      <Band time="07:00" label="Say hello" alt>
        <p className="ns-prose">
          Have a story from the floor?{" "}
          <Link to="/contact" className="ns-coral">
            Pitch yourself as a guest
          </Link>
          .
        </p>
      </Band>
    </Layout>
  );
}
