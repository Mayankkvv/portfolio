import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import useMotionPreference from '../hooks/useMotionPreference'
import './About.css'

const lines = ["I’m Mayank.", "I build backends", "and AI agents."]
const ease = [0.22, 1, 0.36, 1]
const wordReveal = {
  hidden: { y: '110%' },
  shown: delay => ({ y: 0, transition: { duration: 0.72, delay, ease } }),
}

export default function About() {
  const reduced = useMotionPreference()

  return (
    <motion.section id="about" className="about" aria-label="About"
      initial={reduced ? false : 'hidden'} whileInView="shown"
      viewport={{ amount: 0.22 }}>
      <div className="about-copy">
        <p className="about-kicker">About me</p>
        <h2 aria-label={lines.join(' ')}>
          {lines.map((line, row) => (
            <span className="about-line" key={line} aria-hidden="true">
              {line.split(' ').map((word, index) => (
                <motion.span key={index} variants={wordReveal} custom={row * .17 + index * .055}>
                  {word}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>
        <motion.div className="about-intro" variants={{
          hidden: { opacity: 0, y: 16 },
          shown: { opacity: 1, y: 0, transition: { delay: .52, duration: .55, ease } },
        }}>
          <p>I'm from Kanpur and study electronics at IIIT Tiruchirappalli. I like tracing what happens after you hit send, from the first packet to the server's reply.</p>
          <a href="#contact">Open to internships <FiArrowUpRight aria-hidden /></a>
        </motion.div>
      </div>
      <motion.div className="about-portrait" variants={{
        hidden: { clipPath: 'inset(100% 0 0 0)' },
        shown: { clipPath: 'inset(0% 0 0 0)', transition: { duration: .95, ease } },
      }}>
        <motion.img src="/profile-placeholder.jpg" alt="Mayank Kumar" loading="lazy"
          variants={{ hidden: { scale: 1.16 }, shown: { scale: 1, transition: { duration: 1.2, ease } } }} />
      </motion.div>
    </motion.section>
  )
}
