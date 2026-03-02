function SectionTitle({ id, eyebrow, title }) {
  return (
    <header className="section-title-wrap">
      <p className="section-eyebrow" id={id}>
        {eyebrow}
      </p>
      <h2 className="section-title">{title}</h2>
    </header>
  )
}

export default SectionTitle