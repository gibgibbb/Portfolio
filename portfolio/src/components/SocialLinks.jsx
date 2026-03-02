import SectionTitle from './SectionTitle'
import { FaGithub } from 'react-icons/fa'
import { FaLinkedin } from 'react-icons/fa'
import { FaEnvelope } from 'react-icons/fa'

function SocialLinks({ links }) {
  return (
    <section className="content-section" id="connect" aria-labelledby="connect-label">
      <SectionTitle id="connect-label" eyebrow="Social" title="Let’s connect" />
      <div className="social-links" role="list" aria-label="Social media links">
        {links.map((link) => (
          <a key={link.label} role="listitem" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label === 'GitHub' && <FaGithub className="social-icon" />}
            {link.label === 'LinkedIn' && <FaLinkedin className="social-icon" />}
            {link.label === 'Email' && <FaEnvelope className="social-icon" />}
          </a>
        ))}
      </div>
    </section>
  )
}

export default SocialLinks