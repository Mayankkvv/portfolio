import { motion } from 'framer-motion'
import experience from '../utils/experienceData'
import './Experience.css'
import RevealText from './RevealText'

function Experience() {
  return (
    <section id="experience" className="experience">
      <h2 className="section-title"><RevealText text="Experience" /></h2>

      <div className="experience-list">
        {experience.map((item, i) => (
          <motion.div
            key={item.id}
            className="experience-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <div className="experience-card-header">
              <div>
                <h3>{item.role}</h3>
                <p className="experience-company">
                  {item.company} <span className="experience-location">· {item.location}</span>
                </p>
              </div>
              <span className="experience-date">{item.date}</span>
            </div>

            <p className="experience-project">
              <span className="experience-badge">Project</span> {item.project}
            </p>

            <ul className="experience-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="experience-tech-row">
              {item.techStack.map((tech) => (
                <span key={tech} className="experience-tech-tag">{tech}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Experience
