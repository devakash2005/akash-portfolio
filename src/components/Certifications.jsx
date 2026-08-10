import "../styles/Certifications.css";

import {
  FaCertificate,
  FaExternalLinkAlt,
  FaDownload,
} from "react-icons/fa";

import microsoftAI from "../assets/certificates/microsoft-ai.PDF";
import microsoftML from "../assets/certificates/microsoft-ml.PDF";
import ibmPrompt from "../assets/certificates/ibm-prompt.PDF";
import tcsIon from "../assets/certificates/tcs-ion.pdf";
import sih from "../assets/certificates/sih2023.pdf";

function Certifications() {
  const certifications = [
    {
      title: "Introduction to Generative AI and Agents",
      issuer: "Microsoft",
      year: "2026",
      file: microsoftAI,
    },
    {
      title: "Introduction to Machine Learning Concepts",
      issuer: "Microsoft",
      year: "2026",
      file: microsoftML,
    },
    {
      title: "Prompt Engineering for Everyone",
      issuer: "IBM Cognitive Class",
      year: "2026",
      file: ibmPrompt,
    },
    {
      title: "TCS iON Career Edge – Young Professional",
      issuer: "TCS iON",
      year: "2024",
      file: tcsIon,
    },
    {
      title: "Smart India Hackathon 2023",
      issuer: "Government of India",
      year: "2023",
      file: sih,
    },
  ];

  return (
    <section className="certifications" id="certifications">

      <h2 className="section-title">Certifications</h2>

      <div className="certificate-container">

        {certifications.map((certificate, index) => (
          <div className="certificate-card" key={index}>

            <div className="certificate-icon">
              <FaCertificate />
            </div>

            <h3>{certificate.title}</h3>

            <h4>🏆 {certificate.issuer}</h4>

            <span className="certificate-year">
              📅 {certificate.year}
            </span>

            <div className="certificate-buttons">

              <a
                href={certificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="preview-btn"
              >
                <FaExternalLinkAlt />
                Preview
              </a>

              <a
                href={certificate.file}
                download
                className="download-btn"
              >
                <FaDownload />
                Download
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Certifications;