

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Bug,
  Globe,
  Search,
  LockKeyhole,
  Code2,
  ArrowUpRight,
  Network,
  Lock,
} from 'lucide-react';
import './Projects.css';


const projects = [
  {
    number: '01',
    title: 'Next-Gen AI SOC Automation',
    category: 'SOC AUTOMATION',
    description:
      'An AI-assisted SOC automation system integrating Wazuh, Suricata and n8n to analyze security alerts, identify threats, trigger response actions and generate security reports.',
    technologies: ['Wazuh', 'Suricata', 'n8n', 'AI', 'Linux'],
    icon: ShieldCheck,
    github: '',
  },
  {
    number: '02',
    title: 'AI-Powered Phishing & Malware Detection',
    category: 'THREAT DETECTION',
    description:
      'A security analysis platform designed to inspect suspicious URLs, emails and files using threat intelligence, YARA rules and AI-assisted analysis.',
    technologies: ['Python', 'Streamlit', 'VirusTotal', 'YARA'],
    icon: Bug,
    github: 'https://github.com/mohammaddanishm855/AI-Powered-Phishing-and-Malware-Detection',
  },
  {
    number: '03',
    title: 'Phishing Guard Chrome Extension',
    category: 'WEB SECURITY',
    description:
      'A browser extension with a FastAPI backend that helps users analyze suspicious website URLs and email content for potential phishing threats.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'FastAPI'],
    icon: Globe,
    github: 'https://github.com/mohammaddanishm855/Phishing-Guard-Extension',
  },
 
  {
    number: '04',
    title: 'Password Strength Checker',
    category: 'PASSWORD SECURITY',
    description:
      'A password analysis application that evaluates password strength, identifies predictable patterns and provides security recommendations.',
    technologies: ['Python', 'Streamlit', 'zxcvbn'],
    icon: LockKeyhole,
    github: 'https://github.com/mohammaddanishm855/Password-Strength-Checker',
  },
  {
    number: '05',
    title: 'SOC Home Lab',
    category: 'BLUE TEAM & DEFENSIVE SECURITY',
    description:
      'A hands-on SOC environment for security monitoring, threat detection, alert investigation and incident response using host-based and network security tools.',
    technologies: ['Wazuh', 'Suricata', 'Sysmon', 'Network Security'],
    icon: Network,
    github: 'https://github.com/mohammaddanishm855/SOC-HOME-LAB',
  },
   {
    number: '06',
    title: 'Splunk Security Monitoring Lab',
    category: 'SIEM & SECURITY MONITORING',
    description:
      'A Splunk-based SOC lab for Linux security log analysis, authentication and HTTP monitoring, SPL investigations, event correlation and MITRE ATT&CK mapping.',
    technologies: ['Splunk Enterprise', 'SPL', 'Linux', 'MITRE ATT&CK'],
    icon: Search,
    github: 'https://github.com/mohammaddanishm855/splunk-security-monitoring-lab',
  },
  {
    number: '07',
    title: 'CipherVault – Encryption & Decryption',
    category: 'CRYPTOGRAPHY',
    description:
      'A Python-based Streamlit application implementing the Caesar Cipher with customizable shift keys, text encryption, decryption and downloadable results.',
    technologies: ['Python', 'Streamlit', 'Caesar Cipher'],
    icon: Lock,
    github: 'https://github.com/mohammaddanishm855/Encryption-Decryption',
  },
 
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">WHAT I'VE BUILT</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            Practical security projects built through learning,
            experimentation and hands-on development.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon">
                    <Icon size={23} />
                  </div>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-footer">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Code2 size={17} />
                      GitHub Repository
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <span className="project-private">
                      Project details coming soon
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
