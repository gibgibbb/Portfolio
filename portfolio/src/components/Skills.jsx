import SectionTitle from './SectionTitle'

function Skills({ categories }) {
  return (
    <section className="content-section" id="skills" aria-labelledby="skills-label">
      <SectionTitle id="skills-label" eyebrow="Skills" title="Technical toolkit" />
      <div className="skills-grid">
        {categories.map((category) => (
          <article className="skills-card" key={category.group}>
            <h3>{category.group}</h3>
            <ul>
              {category.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills