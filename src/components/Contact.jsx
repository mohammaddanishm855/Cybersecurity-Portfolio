
import "./Contact.css";
import { Mail, Globe, Code, ArrowUpRight } from "lucide-react";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="section-heading">
          <span>GET IN TOUCH</span>
          <h2>Let's Connect</h2>
          <p>
            I'm open to cybersecurity opportunities, internships,
            collaborations, and professional connections.
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-links">

          <a href="mailto:mohammaddanishm855@gmail.com">
            <Mail size={20} />
            <span>mohammaddanishm855@gmail.com</span>
            <ArrowUpRight size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/mohammad-danish-b09a6234a/"
            target="_blank"
            rel="noreferrer"
          >
            <Globe size={20} />
            <span>LinkedIn Profile</span>
            <ArrowUpRight size={18} />
          </a>

          <a
            href="https://github.com/mohammaddanishm855"
            target="_blank"
            rel="noreferrer"
          >
            <Code size={20} />
            <span>GitHub Profile</span>
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
