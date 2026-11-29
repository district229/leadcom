import type { CSSProperties } from "react";
import { keynote } from "@/lib/event";
import "./keynote.css";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function initials(name: string) {
  return name
    .replace(/,.*$/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function Keynote() {
  return (
    <section className="section kn-section" id="keynote">
      <div className="wrap">
        <header className="kn-head">
          <span className="rule rule-center" aria-hidden="true" data-reveal />
          <h2 data-reveal style={delay(0.05)}>
            Keynote Session
          </h2>
        </header>

        <article className="kn-card" aria-labelledby="kn-name">
          <div className="kn-text" data-reveal style={delay(0.1)}>
            <p className="kn-label">Keynote Speaker · {keynote.time}</p>
            <h3 id="kn-name" className={`kn-name ${keynote.name ? "" : "is-tba"}`}>
              {keynote.name || "To be announced"}
            </h3>
            {keynote.designation && <p className="kn-desig">{keynote.designation}</p>}

            <div className="kn-topic">
              <p className="kn-topic-label">Topic</p>
              <p className="kn-topic-text">{keynote.topic}</p>
            </div>
          </div>

          <figure className="kn-portrait" data-reveal style={delay(0.2)}>
            <div className="kn-mat">
              {keynote.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={keynote.photo} alt={keynote.name} loading="lazy" />
              ) : (
                <span className="kn-empty" aria-hidden="true">
                  {keynote.name ? initials(keynote.name) : ""}
                </span>
              )}
            </div>
          </figure>
        </article>
      </div>
    </section>
  );
}
