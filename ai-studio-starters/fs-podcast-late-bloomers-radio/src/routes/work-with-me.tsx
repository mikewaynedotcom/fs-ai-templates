import { createFileRoute } from "@tanstack/react-router";
import { Layout, Wave } from "@/site/Layout";
import { LeadForm } from "@/site/LeadForm";
import { BRAND } from "@/brand";

export const Route = createFileRoute("/work-with-me")({
  head: () => ({ meta: [{ title: `Work with me · ${BRAND.name}` }] }),
  component: WorkWithMe,
});

function WorkWithMe() {
  return (
    <Layout>
      <section className="lb-page-head">
        <p className="lb-kicker">Work with me</p>
        <h1 className="lb-display lb-display-sm">Planning your own second act?</h1>
        <p className="lb-lede">
          I coach a small number of women through a career change, and I speak to groups about
          starting over later in life.
        </p>
      </section>
      <Wave className="lb-rule" />
      <section className="lb-offers">
        <article className="lb-offer">
          <p className="lb-spine-n">01</p>
          <h2 className="lb-h2">Coaching</h2>
          <p>
            One-to-one sessions for women weighing a change. We work on the plan, the money runway
            and the first steps. Describe your format and price here.
          </p>
        </article>
        <article className="lb-offer lb-offer-alt">
          <p className="lb-spine-n">02</p>
          <h2 className="lb-h2">Speaking</h2>
          <p>
            Talks and workshops for associations, employers and conferences on changing careers
            after forty. List your talk titles here.
          </p>
        </article>
      </section>
      <section className="lb-split">
        <aside className="lb-aside">
          <p className="lb-label">How it works</p>
          <p>
            Send a short note. I read each one and reply by email with next steps and availability.
          </p>
        </aside>
        <LeadForm
          reasons={[
            { value: "coaching", label: "Coaching" },
            { value: "speaking", label: "Speaking" },
          ]}
          submitLabel="Send inquiry"
          messageLabel="Tell me a little about where you are"
          extra={
            <label className="lb-field">
              <span>Event date or timing (optional)</span>
              <input name="timing" />
            </label>
          }
        />
      </section>
    </Layout>
  );
}
