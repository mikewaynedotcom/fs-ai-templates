import { useState } from "react";
import { Layout, Sn, Ph } from "../Layout";

const SHORT_BIO =
  "Amara Fields speaks to leaders and HR teams about women's health at work, including menopause, fertility, periods and caregiving. [Placeholder: add verified credentials.]";
const LONG_BIO =
  "Amara Fields is a speaker and workshop leader on women's health at work. Her sessions help managers, HR teams and employee networks talk plainly about menopause, fertility, periods and caregiving, and turn those conversations into practical policy and everyday habits. [Placeholder: add Amara's real background, qualifications and past events before publishing.]";

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div style={{ marginBottom: 32 }}>
      <h3 className="h-m">{label}</h3>
      <p>{text}</p>
      <button
        type="button"
        className="btn alt"
        onClick={() => {
          void navigator.clipboard?.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        }}
      >
        {done ? "Copied" : `Copy ${label.toLowerCase()}`}
      </button>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">Media kit</div>
          <div className="body-col">
            <h1 className="h-l">Everything an event team needs</h1>
            <CopyBlock label="Short bio" text={SHORT_BIO} />
            <CopyBlock label="Long bio" text={LONG_BIO} />
          </div>
          <aside className="side">
            <Sn n={1}>Both bios are placeholders. Confirm every fact before sending.</Sn>
            <Ph title="Download one-sheet">Add a PDF one-sheet link here.</Ph>
          </aside>
        </div>
      </section>
      <section className="sec tint">
        <div className="wrap paper">
          <div className="gut">§ 1 Photos and video</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16,
            }}
          >
            <Ph title="Headshot, color" className="ph-img">
              Add a high-resolution file.
            </Ph>
            <Ph title="Headshot, black and white" className="ph-img">
              Add a high-resolution file.
            </Ph>
            <Ph title="Speaking reel" className="ph-img">
              Add a video link here.
            </Ph>
          </div>
          <aside className="side">
            <Sn n={2}>Planners may crop headshots for programs and social posts.</Sn>
          </aside>
        </div>
      </section>
      <section className="sec">
        <div className="wrap paper">
          <div className="gut">§ 2 Topics and tech</div>
          <div className="body-col">
            <h3 className="h-m">Topics</h3>
            <p>
              Menopause at work · Fertility and IVF leave · Period health · Caregiving and flexible
              work · Writing a health policy · Manager conversations
            </p>
            <h3 className="h-m">AV and tech needs</h3>
            <p>
              Wireless lavalier mic, HDMI to the main screen, a confidence monitor if available, and
              a glass of water at the lectern. For virtual events: a tech check two days before.
            </p>
          </div>
          <aside className="side">
            <Sn n={3}>Tech needs are a starting list. Adjust to the real rider.</Sn>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
