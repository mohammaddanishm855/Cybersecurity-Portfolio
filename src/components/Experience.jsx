
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  BookOpen,
  Terminal,
  Target,
} from 'lucide-react';
import './Experience.css';

const achievements = [
  { number: '25+', title: 'TryHackMe', detail: 'Rooms completed' },
  { number: '10+', title: 'Hack The Box', detail: 'Machines rooted' },
  { number: '8+', title: 'CTF Events', detail: 'Events participated in' },
  { number: '4+', title: 'Write-ups', detail: 'Published investigations' },
];

const experiences = [
  {
    icon: ShieldCheck,
    type: 'HANDS-ON PRACTICE',
    title: 'SOC & Blue Team Operations',
    organization: 'Cybersecurity Home Labs',
    description:
      'Practicing security monitoring, alert investigation, log analysis, threat detection and incident response using security tools in a virtual lab environment.',
    technologies: ['Wazuh', 'Suricata', 'Wireshark', 'Sysmon'],
  },
  {
    icon: Terminal,
    type: 'PRACTICAL TRAINING',
    title: 'Cybersecurity Labs & Challenges',
    organization: 'TryHackMe & Blue Team Labs',
    description:
      'Developing practical investigation skills through hands-on cybersecurity challenges, defensive security exercises and threat analysis scenarios.',
    technologies: ['Threat Hunting', 'SIEM', 'MITRE ATT&CK', 'Linux'],
  },
  {
    icon: BookOpen,
    type: 'PROFESSIONAL TRAINING',
    title: 'SOC Analyst Training',
    organization: 'The Cyber Mentor (TCM)',
    description:
      'Completed SOC-focused training covering security operations, monitoring, alert analysis and foundational incident investigation techniques.',
    technologies: ['SOC Fundamentals', 'Log Analysis', 'Incident Response'],
  },
  {
    icon: Target,
    type: 'CONTINUOUS LEARNING',
    title: 'Security Analysis & Web Security',
    organization: 'Independent Learning',
    description:
      'Continuously developing knowledge of vulnerability assessment, web application security, network security and defensive security practices.',
    technologies: ['Vulnerability Assessment', 'Web Security', 'Network Security'],
  },
];

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="experience-container">

        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY CYBERSECURITY JOURNEY</span>
          <h2>Experience & <span>Achievements</span></h2>
          <p>
            Practical learning, security challenges and hands-on
            cybersecurity experience.
          </p>
        </motion.div>

        <div className="achievement-grid">
          {achievements.map((item, index) => (
            <motion.div
              className="achievement-card"
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3>{item.number}</h3>
              <h4>{item.title}</h4>
              <p>{item.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="experience-card"
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="experience-icon">
                  <Icon size={23} />
                </div>

                <div className="experience-content">
                  <span className="experience-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <h4>{item.organization}</h4>
                  <p>{item.description}</p>

                  <div className="experience-tags">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Experience;
