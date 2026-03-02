import SectionTitle from './SectionTitle'

function Projects({ projects }) {
  return (
    <section className="content-section" id="projects" aria-labelledby="projects-label">
      <SectionTitle id="projects-label" eyebrow="Projects" title="Selected work" />
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <img
              className="project-image"
              src={project.image}
              alt={`${project.title} project preview`}
              loading="lazy"
            />
            <div className="project-content">
              <div className="project-heading">
                <h3>{project.title}</h3>
                <span>{project.timeline}</span>
              </div>
              <p>{project.description}</p>
              <a
                className="project-link"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} GitHub repository`}
              >
                View on GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects