import SectionTitle from './SectionTitle'

function About({ summary }) {
  return (
    <section className="content-section" id="about" aria-labelledby="about-label">
      <SectionTitle id="about-label" eyebrow="About Me" title="Building thoughtful digital experiences" />
      <p className="lead-copy">{summary}</p>
    </section>
  )
}

export default About