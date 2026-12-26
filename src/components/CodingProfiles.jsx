import { motion } from 'framer-motion'
import { SiLeetcode, SiCodeforces, SiCodechef } from 'react-icons/si'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import codingProfiles from '../utils/codingProfilesData'
import './CodingProfiles.css'
import RevealText from './RevealText'

const icons = {
  LeetCode: SiLeetcode,
  Codeforces: SiCodeforces,
  CodeChef: SiCodechef,
  GitHub: FaGithub,
}

function CodingProfiles() {
  return (
    <section id="coding-profiles" className="coding-profiles">
      <RevealText text="Coding Profiles" />
      <div className="coding-profiles-grid">
        {codingProfiles.map((profile, i) => {
          const Icon = icons[profile.platform]
          return (
            <motion.a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              className="profile-card"
              initial={{ opacity: 0, y: 46, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.08 }}
              transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.075 }}
              whileHover={{ y: -6 }}
            >
              <div className="profile-card-top">
                <Icon size={28} />
                <FaExternalLinkAlt size={12} className="profile-card-external" />
              </div>
              <h3>{profile.platform}</h3>
              <p className="profile-handle">@{profile.handle}</p>
              <div className="profile-stats">
                {profile.stats.map((s) => (
                  <div key={s.label} className="profile-stat">
                    <span className="profile-stat-value">{s.value}</span>
                    <span className="profile-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}

export default CodingProfiles