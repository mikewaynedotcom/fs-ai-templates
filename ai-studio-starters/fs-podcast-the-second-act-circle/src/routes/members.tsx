import { createFileRoute } from "@tanstack/react-router";
import { BRAND } from "@/brand";
import { Layout, MemberCard, Placeholder, Split } from "@/site/Layout";
import { EmailCapture } from "@/site/LeadForm";

export const Route = createFileRoute("/members")({
  head: () => ({ meta: [{ title: `Members · ${BRAND.name}` }] }),
  component: Members,
});

function Members() {
  return (
    <Layout>
      <header className="sa-page-hero">
        <div>
          <p className="sa-kicker">The members circle</p>
          <h1 className="sa-display">Your seat in the circle.</h1>
        </div>
        <div style={{ justifySelf: "end", width: "100%", maxWidth: "30rem" }}>
          <MemberCard number="No. 001" />
        </div>
      </header>
      <Split kicker="What members get" title="Inside the circle">
        <ol className="sa-rows">
          <li>
            <div>
              <h3 className="sa-h3">A live circle every month</h3>
              <p>
                Ninety minutes on video with {BRAND.host} and the other members. Bring what you are
                working on.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">A private member space</h3>
              <p>
                Somewhere to post a win, ask a question or find a woman a few steps ahead of you.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">Bonus conversations</h3>
              <p>Longer guest interviews and follow-ups that stay inside the circle.</p>
            </div>
          </li>
          <li>
            <div>
              <h3 className="sa-h3">Small on purpose</h3>
              <p>Membership opens a few times a year so the room stays easy to know.</p>
            </div>
          </li>
        </ol>
      </Split>
      <Split kicker="Membership" title="One simple price" tone="blush">
        <p className="sa-price">{BRAND.memberPrice}</p>
        <p>Placeholder price. Cancel any time. Set your real price in src/brand.ts.</p>
        <div style={{ marginTop: "2rem" }}>
          <Placeholder>Add a real member note here, with her permission.</Placeholder>
        </div>
      </Split>
      <Split kicker="The waitlist" title="Hear first when doors open" tone="plum" id="waitlist">
        <p>Add your name and we will email you when the next round of seats opens.</p>
        <EmailCapture
          kind="member"
          cta="Join the waitlist"
          done="You are on the waitlist. We will email you before doors open."
        />
      </Split>
    </Layout>
  );
}
