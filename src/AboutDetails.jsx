import React from "react";
import { Download } from "lucide-react";
import { ABOUT } from "./aboutData.js";

// The part of the About page below the scrolling intro paragraph.
const Section = ({ id, label, children, className = "" }) => (
  <section className={`about-section ${className}`} id={id} data-reveal>
    <div className="about-label">{label}</div>
    <div className="about-body">{children}</div>
  </section>
);

function AboutDetails({ photo }) {
  const a = ABOUT;
  return (
    <div className="about-details">
      {/* 1. At a glance */}
      <section className="about-glance" data-reveal>
        <div className="about-photo"><img src={photo} alt="Andika" loading="lazy" decoding="async" /><i aria-hidden="true" /></div>
        <div className="about-glance-copy">
          <div className="inner-eyebrow">AT A GLANCE</div>
          <h2>{a.name} <span>{a.role}</span></h2>
          <p>{a.summary}</p>
          <dl className="about-facts">
            {a.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
          {a.cvUrl && (
            <div className="about-actions">
              <a className="about-btn primary" href={a.cvUrl} download><Download size={16} /> Download CV</a>
            </div>
          )}
        </div>
      </section>

      {/* 2. Story */}
      {a.story.length > 0 && (
        <Section label="MY STORY">
          {a.story.map((t, i) => <p key={i} className="about-story">{t}</p>)}
        </Section>
      )}

      {/* 3. What I do */}
      {a.services.length > 0 && (
        <Section label="WHAT I DO">
          <div className="about-cards">
            {a.services.map((s, i) => (
              <article key={s.title} className="about-card" style={{ "--d": `${i * 0.06}s` }}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      {/* 4. Skills */}
      {a.skills.length > 0 && (
        <Section label="SKILLS & TOOLS">
          <div className="about-skills">
            {a.skills.map((g) => (
              <div key={g.group} className="about-skill-group">
                <h3>{g.group}</h3>
                <div className="about-chips">{g.items.map((it) => <span key={it}>{it}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* 5. Experience */}
      {a.experience.length > 0 && (
        <Section label="EXPERIENCE">
          <ol className="about-timeline">
            {a.experience.map((e, i) => (
              <li key={i}>
                <time>{e.period}</time>
                <h3>{e.role}</h3>
                <div className="about-org">{e.org}</div>
                <ul>{e.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* 6. Education */}
      {(a.education.length > 0 || a.certificates.length > 0) && (
        <Section label="EDUCATION">
          <div className="about-edu">
            {a.education.map((e, i) => (
              <div key={i} className="about-edu-item"><time>{e.period}</time><h3>{e.title}</h3><div className="about-org">{e.org}</div></div>
            ))}
            {a.certificates.length > 0 && (
              <div className="about-edu-item"><time>CERTIFICATES</time><div className="about-chips">{a.certificates.map((c, i) => <span key={i}>{c}</span>)}</div></div>
            )}
          </div>
        </Section>
      )}

      {/* 7. How I work */}
      {a.principles.length > 0 && (
        <Section label="HOW I WORK">
          <ol className="about-principles">
            {a.principles.map((p, i) => (
              <li key={p.title}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{p.title}</h3><p>{p.text}</p></div></li>
            ))}
          </ol>
        </Section>
      )}

      {/* 8. Beyond code */}
      {a.beyond.length > 0 && (
        <Section label="BEYOND CODE">
          <div className="about-chips big">{a.beyond.map((b, i) => <span key={i}>{b}</span>)}</div>
        </Section>
      )}
    </div>
  );
}

// memo: the page above re-renders on every scroll tick (to light up the intro text); this part does not need to.
export default React.memo(AboutDetails);
