import { person } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

const subject = encodeURIComponent("Hello from your portfolio");

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap split">
        <SectionHead id="contact-title" title="Contact" />
        <div className="split-body">
          <p className="contact-lead">
            I'm looking for a frontend developer internship. If you have one, or want to talk about
            a project, email me.
          </p>
          <a className="contact-email" href={`mailto:${person.email}?subject=${subject}`}>
            {person.email}
          </a>

          <div className="hero-actions">
            <a className="button" href={`mailto:${person.email}?subject=${subject}`}>Email me</a>
            <a className="button button-ghost" href={person.resume} download>Download resume</a>
          </div>

          <ul className="contact-links">
            <li>
              <span>LinkedIn</span>
              <a className="text-link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
                akash-s-15aa7b280
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a className="text-link" href={person.github} target="_blank" rel="noopener noreferrer">
                devakash2005
              </a>
            </li>
            <li>
              <span>Location</span>
              <span className="contact-plain">{person.location}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
