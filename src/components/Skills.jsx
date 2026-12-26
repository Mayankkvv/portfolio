import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FiActivity, FiBarChart2, FiBox, FiCode, FiDatabase, FiGitBranch, FiGrid, FiLayers, FiMonitor, FiServer, FiShare2, FiSliders, FiTarget, FiTrendingUp } from 'react-icons/fi'
import useMotionPreference from '../hooks/useMotionPreference'
import { SiCrewai, SiExpress, SiFlask, SiGithub, SiLangchain, SiLanggraph, SiRender, SiVercel } from 'react-icons/si'
import './Skills.css'

const skillGroups = [
  { category: 'Languages', items: ['Python', 'C++', 'Java', 'JavaScript'] },
  { category: 'Core Concepts', items: ['DSA', 'OOP', 'System Design', 'Computer Networks', 'Operating Systems', 'DBMS'] },
  { category: 'Web Development', items: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'MERN Stack', 'Flask'] },
  { category: 'Machine Learning', items: ['Regression', 'Classification', 'Clustering', 'Feature Engineering', 'Model Evaluation'] },
  { category: 'AI & Frameworks', items: ['LangChain', 'LangGraph', 'CrewAI', 'TensorFlow', 'PyTorch', 'Scikit-learn'] },
  { category: 'Databases', items: ['SQL', 'MySQL', 'MongoDB'] },
  { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Streamlit', 'AWS', 'Vercel', 'Render'] },
]

// Keep full-color artwork separate from the monochrome keyboard textures.
const logos = {
  Python: 'python', 'C++': 'cplusplus', Java: 'java', JavaScript: 'javascript',
  'React.js': 'react', 'Node.js': 'nodejs', TensorFlow: 'tensorflow', PyTorch: 'pytorch',
  'Scikit-learn': 'scikitlearn', MySQL: 'mysql', MongoDB: 'mongodb', Git: 'git',
  Docker: 'docker', Postman: 'postman', Streamlit: 'streamlit', AWS: 'amazonwebservices',
}

const colors = {
  Python: '#3776ab', 'C++': '#659ad2', Java: '#ea2d2e', JavaScript: '#f0db4f',
  'React.js': '#61dafb', 'Node.js': '#52a044', TensorFlow: '#ff6f00', PyTorch: '#ee4c2c',
  'Scikit-learn': '#f89939', MySQL: '#00618a', MongoDB: '#47a248', Git: '#f34f29',
  Docker: '#2496ed', Postman: '#ff6c37', Streamlit: '#ff4b4b', AWS: '#ff9900',
  LangChain: '#7fc8ff', LangGraph: '#7fc8ff', CrewAI: '#ff5a50',
}

const brandIcons = {
  'Express.js': SiExpress, Flask: SiFlask, GitHub: SiGithub, Render: SiRender,
  Vercel: SiVercel, LangChain: SiLangchain, LangGraph: SiLanggraph, CrewAI: SiCrewai,
}

const conceptIcons = {
  DSA: FiGitBranch, OOP: FiBox, 'System Design': FiLayers,
  'Computer Networks': FiShare2, 'Operating Systems': FiMonitor, DBMS: FiServer,
  'REST APIs': FiCode, 'MERN Stack': FiLayers, SQL: FiDatabase,
  Regression: FiTrendingUp, Classification: FiGrid, Clustering: FiActivity,
  'Feature Engineering': FiSliders, 'Model Evaluation': FiBarChart2,
}

function SkillGrid() {
  return (
    <ul className="stack-grid" aria-label="Tools and technologies">
      {skillGroups.flatMap(({ category, items }) => items.map(item => {
        const Icon = brandIcons[item] ?? conceptIcons[item] ?? FiTarget
        const logo = logos[item]
        return (
          <li key={item} style={{ '--skill': colors[item] ?? 'var(--color-accent)' }}>
            {logo ? (
              <img src={'/assets/tech-stack/' + logo + '.svg'} alt="" width="44" height="44" />
            ) : (
              <Icon aria-hidden color={conceptIcons[item] ? 'var(--color-accent)' : colors[item]} />
            )}
            <span><span className="sr-only">{category}: </span>{item}</span>
          </li>
        )
      }))}
    </ul>
  )
}

export default function Skills({ interactive }) {
  const reduced = useMotionPreference()

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [interactive])

  return (
    <section id="skills" className={interactive ? 'skills interactive' : 'skills'} aria-labelledby="stack-title">
      <div className="stack-stage">
        <header>
          <div className="stack-mask">
            <motion.h2 id="stack-title" initial={reduced ? false : { opacity: 0, y: "95%" }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: reduced ? 0 : .5 }}>
              Tech Stack
            </motion.h2>
          </div>
          <p>{interactive ? '(hint: press a key)' : 'Tools I build with'}</p>
        </header>
      </div>
      <SkillGrid />
    </section>
  )
}
