import useMotionPreference from '../hooks/useMotionPreference'
import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function RevealText({ text }) {
  const reduced = useMotionPreference()
  return (
    <motion.header
      className="chapter"
      initial={reduced ? false : 'hidden'}
      whileInView="shown"
      viewport={{ amount: 0.12 }}
    >
      <div className="chapter-mask">
        <motion.h2
          className="section-title"
          variants={{
            hidden: { y: '105%', rotateX: -30 },
            shown: { y: 0, rotateX: 0, transition: { duration: 0.78, ease } },
          }}
        >{text}</motion.h2>
        {!reduced && <motion.span aria-hidden className="chapter-wipe"
          variants={{
            hidden: { x: '-101%' },
            shown: { x: ['-101%', '0%', '101%'], transition: { duration: 0.68, ease } },
          }}
        />}
      </div>
      {text === 'Experience' && (
        <motion.p variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.45 } } }}>
          My professional journey.
        </motion.p>
      )}
    </motion.header>
  )
}
