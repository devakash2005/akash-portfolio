import { education, training, achievement } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="wrap split">
        <SectionHead id="education-title" title="Education" />
        <div className="split-body">
          <ol className="timeline">
            {education.map((item) => (
              <li key={item.degree}>
                <p className="timeline-years">{item.years}</p>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
                <p className="timeline-score">{item.score}</p>
              </li>
            ))}
          </ol>

          <h3 className="sub-title">Training and achievements</h3>
          <ul className="plain-list">
            <li>
              <p className="other-name">{achievement.title}</p>
              <p>{achievement.text}</p>
            </li>
            {training.map((item) => (
              <li key={item.name}>
                <p className="other-name">{item.name}</p>
                <p>{item.meta}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
