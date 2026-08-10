import resume from "../assets/resume.pdf";
import profile from "../assets/profile.jpg";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-text">

        <p className="hello">👋 Hello, I'm</p>

        <h1>Akash S</h1>

        <h2>MCA Student | React Developer</h2>

        <p className="hero-desc">
          Passionate about building modern web applications and exploring
          Artificial Intelligence. Currently learning React and creating
          projects to strengthen my portfolio.
        </p>

        <div className="hero-buttons">

          <a href={resume} download className="btn primary">
            <FaDownload />
            Resume
          </a>

          <a href="#contact" className="btn secondary">
            Contact Me
          </a>

        </div>

        <div className="social-icons">

          <a
            href="https://github.com/devakash2005"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/akash-s-15aa7b280"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

      <div className="hero-image">
        <img src={profile} alt="Akash" />
      </div>

    </section>
  );
}

export default Hero;