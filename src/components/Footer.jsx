import "../styles/Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <h2>Akash</h2>

        <p>
          React Developer | AI & Machine Learning Enthusiast
        </p>

        <div className="footer-socials">

          <a
            href="https://github.com/devakash2005"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/akash-s-15aa7b280"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:devakash.ac@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>

        </div>

        <p className="footer-copy">
          © 2026 Akash. All Rights Reserved.
        </p>

        <a
          href="#home"
          className="back-to-top"
          aria-label="Back to top"
        >
          <FaArrowUp />
        </a>

      </div>
    </footer>
  );
}

export default Footer;