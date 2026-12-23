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
      <Band time="19:00" label={BRAND.host ? "The host" : "The show"}>
        <div className="ns-split">
          <div>
            <p className="ns-eyebrow">
              {BRAND.hostRole || "A podcast for nurses and night workers"}
            </p>
            <h1 className="ns-display ns-h2" style={{ fontSize: "clamp(2.6rem,6vw,5rem)" }}>
              {BRAND.host ? `Hi, I'm ${BRAND.host}.` : "Company for the night shift."}
            </h1>
            <div className="ns-prose">
              <p>
                Night Shift Notes is a podcast for nurses and everyone else who clocks in when the
                rest of the house is going to bed.
              </p>
              <p>
                It is easy to feel like the only one awake. Put this on and you'll have a voice in
                the car that knows what a rotating schedule does to a Tuesday.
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
          <p>We talk with people who have worked the hours, and we leave in the pauses.</p>
        </div>
      </Band>
      <Band time="03:00" label="Good to know">
        <h2 className="ns-display ns-h2">Privacy comes first</h2>
        <div className="ns-prose">
          <p>
            Stories from work are told without names or details that could point to a patient. The
            show shares experience, and your own clinician is the right person for medical advice.
          </p>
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
