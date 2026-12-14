import { useState } from "react";
import { Layout, SecHead } from "../Layout";
import { TALKS } from "../talks";
import { BRAND } from "@/brand";

// EDIT: replace the placeholder bios with the speaker's real ones.
const SHORT = `${BRAND.name} is a speaker on AI and the future of work for women in business. Her talks give audiences a clear, practical read on how AI is changing their jobs and what to do next. [Placeholder: add one real credential.]`;
const LONG = `${BRAND.name} helps women in business understand what AI is changing in their work, their teams and their careers, and what to do about it. Her keynotes and workshops are built like run sheets: timed, practical and grounded in live examples rather than hype. Before speaking, she worked in operations [placeholder: add real roles and companies]. She is based in ${BRAND.city} [placeholder] and speaks in person and virtually.`;

function Bio({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="bio">
      <div className="bio-top">
        <span className="label">{title}</span>
        <button
          className="copy"
          onClick={() => {
            void navigator.clipboard?.writeText(text).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            });
          }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="p" style={{ maxWidth: "none" }}>
        {text}
      </p>
    </div>
  );
}

export default function MediaKit() {
  return (
    <Layout>
      <section className="hero">
        <div className="wrap grid">
          <div className="hero-meta">
            <span>04 / Media kit</span>
            <span>For planners and press</span>
          </div>
          <h1 className="display">
            Everything your team needs, <em>in one place.</em>
          </h1>
        </div>
      </section>

      <section className="sec" style={{ marginTop: 56 }}>
        <div className="wrap grid">
          <SecHead n="01">Bios</SecHead>
          <div className="sec-body">
            <Bio title="Short bio, 45 words" text={SHORT} />
            <Bio title="Long bio, 90 words" text={LONG} />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="02">Headshots and video</SecHead>
          <div className="sec-body">
            <div className="cols-3" style={{ marginBottom: 24 }}>
              <div className="ph ph-tall">
                <strong>Headshot 1</strong>Portrait, 4:5, high resolution
              </div>
              <div className="ph ph-tall">
                <strong>Headshot 2</strong>On stage, landscape
              </div>
              <div className="ph ph-tall">
                <strong>Headshot 3</strong>Black and white, square
              </div>
            </div>
            <div className="ph ph-video">
              <strong>Speaker reel</strong>Add a 2 to 3 minute video of a real talk here.
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="03">Topics</SecHead>
          <div className="sec-body">
            <ol className="numlist">
              {TALKS.map((t) => (
                <li key={t.slug}>
                  <b>{t.title}</b>
                  {t.promise}
                </li>
              ))}
              <li>
                <b>Also available</b>AI policy for small teams, AI and hiring, fireside chats and
                panel moderation.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid">
          <SecHead n="04">AV and tech needs</SecHead>
          <div className="sec-body cols-2">
            <ol className="numlist">
              <li>
                <b>Wireless lavalier mic</b>Plus a handheld backup for audience questions.
              </li>
              <li>
                <b>Laptop input at the lectern</b>HDMI or USB-C. Slides are 16:9.
              </li>
              <li>
                <b>Reliable internet</b>A wired line or a dedicated network for the live demo.
              </li>
              <li>
                <b>Confidence monitor</b>Preferred, not required.
              </li>
            </ol>
            <div>
              <p className="p">
                Virtual sessions run on your platform. A 20-minute tech check the day before is part
                of every booking.
              </p>
              <div className="ph">
                <strong>Download one-sheet</strong>
                Add a link to the PDF one-sheet here.
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
