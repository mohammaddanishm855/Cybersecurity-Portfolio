
import { motion } from 'framer-motion';
import {
  GraduationCap,
  ShieldCheck,
  Target,
  Globe,
} from 'lucide-react';
import './About.css';

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me</span></h2>
          <p>My journey, interests, and direction in cybersecurity.</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Exploring security. Analyzing threats. Building safer systems.</h3>

            <p>
              I'm Mohammad Danish, a final-year Information Technology
              student passionate about cybersecurity and information
              security. My interests span Security Operations Center (SOC)
              operations, security analysis, and web application security.
            </p>

            <p>
              I enjoy analyzing security events, investigating suspicious
              activities, monitoring systems, and identifying vulnerabilities.
              I'm also interested in web security, understanding common
              web application attacks, and learning how to secure applications.
            </p>

            <p>
              Through hands-on labs and personal projects, I'm developing
              practical skills in SIEM monitoring, threat detection,
              network security, vulnerability assessment, and web security.
              My goal is to grow as a Security Analyst and contribute to
              building and protecting secure digital environments.
            </p>
          </motion.div>

          <motion.div
            className="about-cards"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-card">
              <div className="about-card-icon"><GraduationCap /></div>
              <div>
                <h4>Education</h4>
                <p>B.Tech – Information Technology</p>
                <span>Muffakham Jah College of Engineering & Technology</span>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon"><ShieldCheck /></div>
              <div>
                <h4>Security Analysis</h4>
                <p>SOC & Defensive Security</p>
                <span>SIEM · Threat Detection · Incident Investigation</span>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon"><Globe /></div>
              <div>
                <h4>Web Security</h4>
                <p>Web Application Security</p>
                <span>Vulnerability Assessment · Web Attack Analysis</span>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon"><Target /></div>
              <div>
                <h4>Career Direction</h4>
                <p>Security Analyst</p>
                <span>SOC Operations · Defensive & Web Security</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
