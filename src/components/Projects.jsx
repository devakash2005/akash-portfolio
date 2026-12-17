import { projects, otherWork } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

function Phone({ src, alt }) {
  return (
    <div className="phone">
      <img src={src} alt={alt} loading="lazy" width="520" height="1100" />
    </div>
  );
}

function Browser({ src, alt }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <i /><i /><i />
      </div>
      <img src={src} alt={alt} loading="lazy" width="1356" height="630" />
    </div>
  );
}

const media = {
  pneumovision: (
    <div className="phones">
      <Phone src="/img/pv-welcome.webp" alt="PneumoVision welcome screen asking for a name and email" />
      <Phone src="/img/pv-scan.webp" alt="PneumoVision scanning a chest X-ray with DenseNet121" />
      <Phone src="/img/pv-result.webp" alt="PneumoVision result showing pneumonia detected with a 97% confidence score" />
      <Phone src="/img/pv-chat.webp" alt="PneumoVision virtual assistant answering questions about pneumonia" />
    </div>
  ),
  "pos-admin": (
    <div className="browsers">
      <Browser src="/img/pos-products.webp" alt="POS Admin Panel products table with search and an add product button" />
      <Browser src="/img/pos-variants.webp" alt="POS Admin Panel variants table with price and active toggles" />
    </div>
  ),
  footstep: (
    <div className="photos">
      <img
        src="/img/footstep-1.webp"
        alt="Footstep power generation model with piezoelectric sensors, breadboard, Arduino Uno and LCD on pink card"
        loading="lazy"
        width="1400"
        height="788"
      />
      <img
        src="/img/footstep-2.webp"
        alt="Second view of the footstep power generation circuit"
        loading="lazy"
        width="1400"
        height="1050"
      />
    </div>
  ),
};

function Project({ project }) {
  const titleId = `${project.id}-title`;
  return (
    <article className="project" aria-labelledby={titleId}>
      <div className="project-copy">
        <p className="project-kind">{project.kind}</p>
        <h3 id={titleId}>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>

        {project.points.length > 0 && (
          <ul className="project-points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {project.results && (
          <div className="results">
            <dl>
              {project.results.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <p>{project.resultNote}</p>
          </div>
        )}

        <dl className="stack">
          <dt>Built with</dt>
          <dd>{project.stack.join(", ")}</dd>
        </dl>

        {project.note && <p className="project-note">{project.note}</p>}

        <p className="project-links">
          {project.links.map((link) => (
            <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </p>
      </div>
      <div className="project-media">{media[project.id]}</div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead id="projects-title" title="Projects">
          Three things I've built, and two smaller ones.
        </SectionHead>

        <div className="project-list">
          {projects.map((project) => (
            <Project key={project.id} project={project} />
          ))}
        </div>

        <div className="other-work">
          <h3>Also built</h3>
          <ul>
            {otherWork.map((item) => (
              <li key={item.name}>
                <p className="other-name">{item.name}</p>
                <p className="other-meta">{item.meta}</p>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
