import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiX } from 'react-icons/fi'
import ProjectContent from './ProjectContent'
import TechnologyDock from './TechnologyDock'

export default function ProjectPreview({ project, category, trigger, dismiss }) {
  const dialog = useRef(null)
  const startY = useRef(0)

  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    return () => {
      modal.close()
      trigger.focus({ preventScroll: true })
    }
  }, [trigger])

  return createPortal(
    <dialog ref={dialog} className="project-preview" aria-labelledby="preview-title"
      data-lenis-prevent="" onCancel={dismiss}
      onClick={event => { if (event.target === dialog.current) dismiss() }}>
      <div className="preview-layout">
        <div className="preview-handle" aria-hidden
          onTouchStart={event => { startY.current = event.touches[0].clientY }}
          onTouchEnd={event => { if (event.changedTouches[0].clientY - startY.current > 55) dismiss() }} />
        <header className="preview-bar">
          <h2 id="preview-title">{project.title}</h2>
          <span>{category}</span>
          <div className="preview-links">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer">Source</a>}
            {project.demo && <a className="preview-visit" href={project.demo} target="_blank" rel="noreferrer">Visit <FiArrowUpRight /></a>}
          </div>
          <button type="button" aria-label="Close preview" onClick={dismiss}><FiX /></button>
        </header>
        <div className="preview-scroll" tabIndex={0} data-lenis-prevent="">
          <TechnologyDock stack={project.techStack} />
          <article>
            <p>{project.tagline}</p>
            <ProjectContent project={project} />
            <Link to={'/projects/' + project.id} target="_blank" rel="noreferrer">Open project page <FiArrowUpRight /></Link>
          </article>
        </div>
      </div>
    </dialog>, document.body
  )
}
