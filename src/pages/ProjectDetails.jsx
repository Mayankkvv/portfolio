import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";
import projects from "../utils/projectsData";
import "../components/ProjectDetails.css";
import ProjectContent from "../components/ProjectContent";

function ProjectDetails() {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="project-not-found">
        <h1>Project not found</h1>
        <Link to="/" className="project-details-back">
          ← Back to home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      className="project-details"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/#projects" className="project-details-back">
        <FaArrowLeft /> Back to projects
      </Link>

      <div className="project-details-header">
        <h1>{project.title}</h1>
        <p>{project.tagline}</p>
        <div className="project-details-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              <FaGithub /> View Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              <FaExternalLinkAlt /> Live Demo
            </a>
          )}
        </div>
      </div>

      <ProjectContent project={project} />
    </motion.div>
  );
}

export default ProjectDetails;
