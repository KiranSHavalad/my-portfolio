import { useState } from 'react'
import { ExternalLink, Github, Plus, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="projects" className="section">
      <div className="section-heading"><span>05 / Selected work</span><h2>Ideas turned into <em>systems.</em></h2></div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article className="project-card glass-card" key={project.title}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }} viewport={{ once: true }}>
            <div className="project-visual">
              <div className="project-orbit"><span /><span /><span /></div>
              <b>{String(index + 1).padStart(2, '0')}</b>
            </div>
            <div className="project-content">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-row">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
              <div className="project-actions">
                <button onClick={() => setOpen(open === index ? null : index)}>{open === index ? <X /> : <Plus />} Project details</button>
                <a href={project.github || '#'} aria-label="GitHub repository" title="Add repository URL"><Github /></a>
                <a href={project.demo || '#'} aria-label="Live demo" title="Add demo URL"><ExternalLink /></a>
              </div>
              {open === index && (
                <motion.ul className="project-details" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  {project.features.map(feature => <li key={feature}>{feature}</li>)}
                </motion.ul>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
