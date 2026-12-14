import type { Episode } from "./episodes";
import { pad } from "./episodes";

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
