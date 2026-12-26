import { SKILLS } from '../keyboard/skills'
import projects from '../utils/projectsData'
import experience from '../utils/experienceData'
import timeline from '../utils/timelineData'

function MiniKeyboard() {
  return (
    <div className="mini-keys">
      {SKILLS.map(skill => <img key={skill.name} alt="" src={skill.icon} style={{ background: skill.color }} />)}
    </div>
  )
}

// These miniatures share the portfolio's data without starting a second WebGL scene.
export default function MenuPreview({ id }) {
  const job = experience[0]
  return (
    <div className={'menu-mini mini-' + id} aria-hidden="true">
      {id === 'hero' && <>
        <div><small>Hi, I'm</small><strong>Mayank<br />Kumar</strong><small>Software Engineer</small><b>Resume</b></div>
        <MiniKeyboard />
      </>}
      {id === 'skills' && <><strong>Explore my skills</strong><MiniKeyboard /></>}
      {id === 'about' && <>
        <strong>About</strong>
        <div><img src="/profile-placeholder.jpg" alt="" /><div><b>Mayank Kumar</b><p>Backend & Systems</p><p>Agentic AI Builder</p><p>Codeforces Specialist</p></div></div>
      </>}
      {id === 'experience' && <>
        <strong>Experience</strong><small>My professional journey.</small>
        <div><b>{job.role}</b><p>{job.company} · {job.date}</p><p>{job.project}</p><small>{job.techStack.join(' · ')}</small></div>
      </>}
      {id === 'projects' && <>
        <strong>Projects</strong>
        <div>{projects.map(item => <img src={item.image} alt="" key={item.id} />)}</div>
      </>}
      {id === 'timeline' && <>
        <strong>Timeline</strong>
        <div>{timeline.map(item => <p key={item.title}><small>{item.date}</small>{item.title}</p>)}</div>
      </>}
      {id === 'contact' && <>
        <strong>LET'S WORK<br />TOGETHER</strong>
        <div><b>Contact Form</b><i /><i /><i /><small>Send Message</small></div>
        <MiniKeyboard />
      </>}
    </div>
  )
}
