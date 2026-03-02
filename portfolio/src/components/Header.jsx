import { FaPhone } from "react-icons/fa"
import { FaEnvelope } from "react-icons/fa"
import { FaLocationArrow } from "react-icons/fa"

function Header({ profile }) {
  return (
    <header className="hero" id="top">
      <nav className="top-nav" aria-label="Primary">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#connect">Social</a>
      </nav>

      <div className="hero-content">
        <p className="hero-kicker">Portfolio</p>
        <h1>{profile.name}</h1>
        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">{profile.intro}</p>
        <ul className="hero-meta" aria-label="Contact details">
          <li>
            <FaLocationArrow className="hero-location-icon" />
            {profile.location}
          </li>
          <li>
            <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
              <FaPhone className="hero-phone-icon" />
              {profile.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>
                <FaEnvelope className="hero-email-icon" />
                {profile.email}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header