import SectionTitle from './SectionTitle'

function Education({ entries }) {
  return (
    <section className="content-section" id="education" aria-labelledby="education-label">
      <SectionTitle id="education-label" eyebrow="Education" title="Academic background" />
      <div className="education-list">
        {entries.map((entry) => (
          <article key={entry.degree} className="education-card">
            <h3>{entry.degree}</h3>
            <p>{entry.school}</p>
            <p>{entry.period}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education