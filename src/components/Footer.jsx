import { nav, person } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-name">{person.name}</p>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Akash S. All rights reserved.</p>
        </div>

        <nav aria-label="Footer">
          <ul className="footer-nav">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer-social">
          <li>
            <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
          <li>
            <a href={`mailto:${person.email}`}>Email</a>
          </li>
          <li>
            <a href="#top">Back to top</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
