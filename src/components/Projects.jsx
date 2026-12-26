import useMotionPreference from '../hooks/useMotionPreference'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import projects from '../utils/projectsData'
import RevealText from './RevealText'
import ProjectPreview from './ProjectPreview'
import './Projects.css'

const presentation = {
  'sync-engine': ['Collaborative editor', 'storekit'],
  'workflow-automation-platform': ['Workflow automation', 'unottr'],
  'packet-analyzer': ['Network analysis', 'codingducks'],
  'research-agent': ['AI research', 'gumbalup'],
  'dynamic-pricing-engine': ['Dynamic pricing', 'peakposts'],
  'netflix-retention-intelligence': ['Retention analytics', 'kanbi'],
}

function ProjectCard({ project, open }) {
  const [category, wallpaper] = presentation[project.id]
  const frame = useRef(null)
  const strip = useRef(null)
  const [distance, setDistance] = useState(0)
  const [hover, setHover] = useState(false)
  const reduced = useMotionPreference()

  useEffect(() => {
    const viewport = frame.current
    const images = strip.current
    const resize = new ResizeObserver(() => {
      setDistance(Math.max(0, images.offsetHeight - viewport.clientHeight))
    })
    resize.observe(images)
    resize.observe(viewport)
    return () => resize.disconnect()
  }, [])

  const active = hover && !reduced
  return (
    <button type="button" className="project-card" aria-haspopup="dialog"
      style={{ backgroundImage: 'url(/assets/backgrounds/' + wallpaper + '.jpg)' }}
      onClick={event => open({ project, category, trigger: event.currentTarget })}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={event => setHover(event.target.matches(':focus-visible'))}
      onBlur={() => setHover(false)}>
      <span className="project-frame" ref={frame}>
        <motion.span className="project-strip" ref={strip}
          animate={{ y: active ? -distance : 0 }}
          transition={{
            duration: reduced ? 0 : active ? distance / 120 : Math.min(0.75, Math.max(0.4, distance / 340)),
            ease: active ? 'linear' : [0.25, 1, 0.5, 1],
          }}>
          <img src={project.image} alt="" loading="lazy" />
          <img src={project.architectureImage} alt="" loading="lazy" />
        </motion.span>
      </span>
      <span className="project-caption">
        <span>{project.title}</span>
        <span className="project-category">{category}</span>
      </span>
    </button>
  )
}

export default function Projects() {
  const section = useRef(null)
  const [selection, setSelection] = useState(null)
  const reduced = useMotionPreference()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8])

  return (
    <section id="projects" className="projects" ref={section}>
      <motion.div className="project-gallery" style={reduced ? {} : { opacity, scale }}>
        <RevealText text="Projects" />
        <div className="projects-grid">
          {projects.map(project => <ProjectCard key={project.id} project={project} open={setSelection} />)}
        </div>
      </motion.div>
      {selection && <ProjectPreview {...selection} dismiss={() => setSelection(null)} />}
    </section>
  )
}
