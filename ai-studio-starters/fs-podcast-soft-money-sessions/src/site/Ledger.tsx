import type { Episode } from "./episodes";
import { pad, SUBJECTS } from "./episodes";

export function Ledger({ items }: { items: Episode[] }) {
  return (
    <div className="sm-ledger" role="list">
      <div className="sm-ledger-head" aria-hidden="true">
        <span>Episode</span>
        <span>Topic</span>
        <span>Length</span>
        <span>No.</span>
      </div>
      {items.map((e) => (
        <article className="sm-entry" role="listitem" key={e.no}>
          <div>
            <h3>{e.title}</h3>
            <p>{e.summary}</p>
          </div>
          <span className="sm-tag">{e.topic}</span>
          <span className="sm-meta sm-num">{e.length}</span>
          <span className="sm-no" aria-label={`Episode ${e.no}`}>
            {pad(e.no)}
          </span>
        </article>
      ))}
    </div>
  );
}

/** The same ledger, listing what the show covers. Used until episodes are published. */
export function SubjectLedger({ limit = SUBJECTS.length }: { limit?: number }) {
  return (
    <div className="sm-ledger" role="list">
      {SUBJECTS.slice(0, limit).map((s, i) => (
        <article
          className="sm-entry"
          role="listitem"
          key={s.title}
          style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}
        >
          <div>
            <h3>{s.title}</h3>
            <p>{s.summary}</p>
            <span className="sm-tag" style={{ display: "inline-block", marginTop: 12 }}>
              {s.topic}
            </span>
          </div>
          <span className="sm-no" aria-hidden="true">
            {i + 1}
          </span>
        </article>
      ))}
    </div>
  );
}
