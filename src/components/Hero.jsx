import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFileAlt } from "react-icons/fa";
import useRotatingText from "../hooks/useRotatingText";
import "./Hero.css";

const roles = [
  "Software Engineer",
  "Backend Engineer",
  "Full Stack Developer",
  "AI Engineer",
  "ML Engineer",
  "Agentic AI Builder",
];

function Hero({ loading }) {
  const currentRole = useRotatingText(roles, 2200, loading);

  return (
    <section className="hero" id="hero" data-loading={loading}>
      <div className="hero-copy">
        <p>Hi, I'm</p>
        <h1>Mayank<br/>Kumar</h1>
        <div className="hero-role"><motion.p key={currentRole} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="role">{currentRole}</motion.p></div>
        <div className="actions">
          <a href="/resume.pdf" target="_blank" rel="noreferrer"><FaFileAlt/> Resume</a>
          <a href="#projects">View Projects</a>
          <a href="https://github.com/Mayankkvv" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub/></a>
          <a href="https://linkedin.com/in/mayank-kumar-004b5b280" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin/></a>
        </div>
      </div>
      <a href="#skills" className="mouse" aria-label="Scroll to Tech Stack"/>
    </section>
  )
}
export default Hero
