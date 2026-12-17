import { useState } from "react";
import { nav, person } from "../data/content.js";
import useActiveSection from "./useActiveSection.js";

const ids = nav.map((item) => item.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#top" onClick={() => setOpen(false)}>
          {person.name}
        </a>

        <nav
          id="site-nav"
          className={open ? "site-nav is-open" : "site-nav"}
          aria-label="Primary"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button-small" href={person.resume} download>
            Download resume
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
