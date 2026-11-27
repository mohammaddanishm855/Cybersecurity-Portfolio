
import { motion } from 'framer-motion';
import { BookOpen, ExternalLink } from 'lucide-react';
import ibmCertificate from '../assets/ibm-certificate.png';
import thmCertificate from '../assets/thm-certificate.png';
import './Certifications.css';

const certifications = [
  {
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'November 7, 2026',
    image: ibmCertificate,
  },
  {
    title: 'SOC Level 1 Learning Path',
    issuer: 'TryHackMe',
    date: 'November 23, 2026',
    detail: 'Course duration: 65 hours 29 minutes',
    image: thmCertificate,
  },
];

function Certifications() {
  return (
    <section className="certifications section" id="certifications">
      <div className="certifications-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY QUALIFICATIONS</span>
          <h2>Certifications & <span>Training</span></h2>
          <p>Professional learning and cybersecurity achievements.</p>
        </motion.div>

        <div className="certification-grid">
          {certifications.map((item, index) => (
            <motion.article
              className="certification-card"
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <a
                href={item.image}
                target="_blank"
                rel="noreferrer"
                className="certificate-image-link"
                aria-label={`View full ${item.title} certificate`}
              >
                <img
                  src={item.image}
                  alt={`${item.issuer} certificate for ${item.title}`}
                  className="certificate-image"
                />
                <span className="certificate-overlay">
                  <ExternalLink size={18} />
                  View Certificate
                </span>
              </a>

              <div className="certificate-info">
                <span className="certification-type">CERTIFICATE</span>
                <h3>{item.title}</h3>
                <p>{item.issuer}</p>
                <span className="certification-date">
                  Issued / Completed: {item.date}
                </span>
                {item.detail && <small>{item.detail}</small>}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="training-card">
          <div className="certification-icon">
            <BookOpen size={24} />
          </div>
          <div>
            <h3>SOC Analyst Training</h3>
            <p>The Cyber Mentor (TCM)</p>
            <small>Completed SOC-focused professional training</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
