import AnimatedCounter from './AnimatedCounter'
import './ProjectDetails.css'

export default function ProjectContent({ project }) {
  return (
    <>
      <div className="project-details-image">
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>

      {project.description && (
        <div className="project-details-section">
          <h2>Overview</h2>
          <div className="project-details-description">
            {Array.isArray(project.description) ? (
              project.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))
            ) : (
              <p>{project.description}</p>
            )}
          </div>
        </div>
      )}

      <div className="project-details-section">
        <h2>Tech Stack</h2>
        <div className="project-details-tech-row">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>

      <div className="project-details-section">
        <h2>Key Features</h2>
        <ul className="project-details-features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      <div className="project-details-section">
        <h2>Metrics</h2>
        <div className="project-details-metrics">
          {project.metrics.map((m) => (
            <div key={m.label} className="metric-block">
              <div className="metric-value">
                <AnimatedCounter value={m.value} />
              </div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="project-details-section">
        <h2>Architecture</h2>
        <div className="project-details-image">
          <img
            src={project.architectureImage}
            alt={`${project.title} architecture diagram`}
            loading="lazy"
          />
        </div>
      </div>
    </>
  )
}
