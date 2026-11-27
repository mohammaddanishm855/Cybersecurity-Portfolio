
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Network,
  Globe,
  Code2,
  Terminal,
} from 'lucide-react';
import './Skills.css';

const skillGroups = [
  {
    title: 'SOC & Security Analysis',
    icon: ShieldCheck,
    skills: ['Wazuh', 'Splunk','Elastic', 'Kibana','Microsoft Defender & sentianl','Log Analysis', 'Sysmon', 'MITRE ATT&CK','Threat Detection','Incident Response'],
  },
  {
    title: 'Network Security',
    icon: Network,
    skills: ['Wireshark', 'Nmap', 'Suricata', 'Snort', 'Network Monitoring','Firewall'],
  },
  {
    title: 'Web Security',
    icon: Globe,
    skills: [
      'Web Vulnerability Assessment',
      'OWASP Top 10',
      'Burp Suite',
      'Web Application Security',
    ],
  },
  {
    title: 'Programming & Automation',
    icon: Code2,
    skills: ['Python', 'JavaScript','C++','Java','SPL','KQL','N8N'],
  },
  {
    title: 'Systems & Tools',
    icon: Terminal,
    skills: ['Linux', 'Windows', 'Git', 'GitHub', 'VirusTotal', 'YARA'],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">TECHNICAL EXPERTISE</span>
          <h2>My <span>Skills</span></h2>
          <p>Tools and technologies I use and continue to explore.</p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
