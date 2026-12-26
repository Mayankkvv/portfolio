import { motion } from 'framer-motion'
import timeline from '../utils/timelineData'
import './Timeline.css'
import RevealText from './RevealText'

function Timeline() {
  return (
    <section id="timeline" className="timeline-section">
      <RevealText text="Timeline" />
      <div className="timeline-track">
        {timeline.map((item, i) => (
          <motion.div
            key={item.title}
            className="timeline-item"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.075 }}
          >
            <div className="timeline-dot" />
            <div className="timeline-content">
              <span className="timeline-date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Timeline