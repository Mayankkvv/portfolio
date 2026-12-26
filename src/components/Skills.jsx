import { motion } from 'framer-motion'
import './Skills.css'
import { SKILLS } from '../keyboard/skills'
import RevealText from './RevealText'

const skillGroups = [
  { category: 'Languages', items: ['Python', 'C++', 'Java', 'JavaScript'] },
  { category: 'Core Concepts', items: ['DSA', 'OOP', 'System Design', 'Computer Networks', 'Operating Systems', 'DBMS'] },
  { category: 'Web Development', items: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'MERN Stack', 'Flask'] },
  { category: 'Machine Learning', items: ['Regression', 'Classification', 'Clustering', 'Feature Engineering', 'Model Evaluation'] },
  { category: 'AI & Frameworks', items: ['LangChain', 'LangGraph', 'CrewAI', 'TensorFlow', 'PyTorch', 'Scikit-learn'] },
  { category: 'Databases', items: ['SQL', 'MySQL', 'MongoDB'] },
  { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Streamlit', 'AWS', 'Vercel', 'Render'] },
]

const marqueeSkillsRow1 = SKILLS.slice(0,12)
const marqueeSkillsRow2 = SKILLS.slice(12)

function Skills() {
  return (
    <section id="skill-list" className="skills">
      <RevealText text="Skills" />

      <div className="skills-marquee-container">
        {/* Row 1: Left to Right */}
        <div className="skills-marquee-track track-ltr">
          {[...marqueeSkillsRow1, ...marqueeSkillsRow1].map((skill, index) => (
            <div key={`row1-${skill.name}-${index}`} className="skill-banner-badge">
              <img width="19" height="19" src={skill.icon} alt=""/>
              <span>{skill.label}</span>
            </div>
          ))}
        </div>

        {/* Row 2: Right to Left */}
        <div className="skills-marquee-track track-rtl">
          {[...marqueeSkillsRow2, ...marqueeSkillsRow2].map((skill, index) => (
            <div key={`row2-${skill.name}-${index}`} className="skill-banner-badge">
              <img width="19" height="19" src={skill.icon} alt=""/>
              <span>{skill.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.category}
            className="skills-card"
            initial={{ opacity: 0, y: 46, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.075 }}
            whileHover={{ y: -6 }}
          >
            <h3>{group.category}</h3>
            <div className="skills-tags">
              {group.items.map((item) => (
                <span key={item} className="skill-tag">{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills