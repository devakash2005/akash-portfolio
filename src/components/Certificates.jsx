import { certificates } from "../data/content.js";
import SectionHead from "./SectionHead.jsx";

export default function Certificates() {
  return (
    <section className="section section-tint" id="certificates" aria-labelledby="certificates-title">
      <div className="wrap split">
        <SectionHead id="certificates-title" title="Certificates">
          Open any certificate to see the original PDF.
        </SectionHead>
        <ul className="cert-list split-body">
          {certificates.map((cert) => (
            <li key={cert.title}>
              <div>
                <p className="cert-title">{cert.title}</p>
                <p className="cert-meta">
                  {cert.issuer}
                  {cert.date ? `, ${cert.date}` : ""}
                </p>
              </div>
              {cert.file && (
                <a
                  className="text-link"
                  href={cert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open certificate: ${cert.title}`}
                >
                  View PDF
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
