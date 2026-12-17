import { about, skills } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

export default function About() {
  return (
    <section className="section section-tint" id="about" aria-labelledby="about-title">
      <div className="wrap split">
        <SectionHead id="about-title" title="About" />
        <div className="split-body">
          <div className="prose">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <dl className="facts">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="sub-title">Skills</h3>
          <div className="skills">
            {skills.map((group) => (
              <div key={group.group}>
                <h4>{group.group}</h4>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
