import { motion } from 'framer-motion'
import { FaTrophy } from 'react-icons/fa'
import achievements from '../utils/achievementsData'
import './Achievements.css'
import RevealText from './RevealText'

function Achievements() {
  return (
    <section id="achievements" className="achievements">
      <RevealText text="Achievements" />
      <div className="achievements-grid">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            className="achievement-card"
            initial={{ opacity: 0, y: 46, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.075 }}
            whileHover={{ y: -6 }}
          >
            <FaTrophy className="achievement-icon" />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Achievements