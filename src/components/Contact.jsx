import "../styles/Contact.css";

import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <h2 className="section-title">Get In Touch</h2>

      <p className="contact-subtitle">
        I'm always open to discussing new opportunities, collaborations,
        or exciting projects.
      </p>

      <div className="contact-container">

        {/* Contact Information */}

        <div className="contact-info">

          <div className="contact-card">
            <FaEnvelope className="contact-icon" />

            <div>
              <h3>Email</h3>

              <a href="mailto:devakash.ac@gmail.com">
                devakash.ac@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />

            <div>
              <h3>Location</h3>
              <p>Dindigul, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-card">
            <FaGithub className="contact-icon" />

            <div>
              <h3>GitHub</h3>

              <a
                href="https://github.com/devakash2005"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/devakash2005
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaLinkedin className="contact-icon" />

            <div>
              <h3>LinkedIn</h3>

              <a
                href="https://linkedin.com/in/akash-s-15aa7b280"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/akash-s-15aa7b280
              </a>
            </div>
          </div>

        </div>

        {/* Contact Form */}

        <div className="contact-form">

          <form>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;