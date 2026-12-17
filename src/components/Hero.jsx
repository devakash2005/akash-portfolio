import { person } from "../data/content.js";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status hero-step" style={{ "--i": 0 }}>
            <span className="status-dot" aria-hidden="true" />
            Open to frontend internships
          </p>
          <h1 id="hero-title" className="hero-step" style={{ "--i": 1 }}>
            Akash S
          </h1>
          <p className="lead hero-step" style={{ "--i": 2 }}>
            I'm a frontend developer building React interfaces, including an Android app with a
            deep-learning model behind it.
          </p>
          <div className="hero-actions hero-step" style={{ "--i": 3 }}>
            <a className="button" href="#projects">See projects</a>
            <a className="button button-ghost" href="#contact">Contact me</a>
          </div>
          <p className="hero-meta hero-step" style={{ "--i": 4 }}>
            MCA student at The Gandhigram Rural Institute.
            <br />
            Based in {person.location}.
          </p>
        </div>

        <figure className="portrait hero-step" style={{ "--i": 2 }}>
          <img
            src={person.photo}
            alt="Portrait of Akash in a navy suit"
            width="900"
            height="1351"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}
