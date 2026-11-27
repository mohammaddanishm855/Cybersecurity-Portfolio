
import profilePhoto from '../assets/profile.jpg';
import resume from '../assets/resume/Mohammad_Danish_Resume.png';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ArrowUpRight,
  Eye,
  Terminal,
  Activity,
  Network
} from 'lucide-react';

import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-status">
            <span className="status-dot"></span>
            CYBERSECURITY ENGINEER
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1>
            Mohammad <span>Danish</span>
          </h1>

          <h2>
            Cybersecurity Engineer <br />
            <span>/ SOC Analyst</span>
          </h2>

          <p className="hero-description">
            Passionate about defensive security, threat detection,
            security monitoring and vulnerability assessment.
            I build practical security solutions and explore
            real-world cybersecurity challenges through hands-on labs.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              Explore Projects <ArrowUpRight size={18} />
            </a>

            <a
              href={resume}
              className="hero-secondary-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Eye size={17} /> View Resume
            </a>
          </div>

          <div className="hero-specialties">
            <div>
              <ShieldCheck size={19} />
              <span>Threat Detection</span>
            </div>

            <div>
              <Activity size={19} />
              <span>SOC Operations</span>
            </div>

            <div>
              <Network size={19} />
              <span>Network Security</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-image-frame">
            <img
              src={profilePhoto}
              alt="Mohammad Danish - Cybersecurity Engineer"
              className="profile-photo"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
