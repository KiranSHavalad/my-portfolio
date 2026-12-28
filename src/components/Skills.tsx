import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading"><span>03 / Expertise</span><h2>Systems I <em>work with.</em></h2></div>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.article className="skill-card glass-card" key={group.name}
            initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }} viewport={{ once: true }}>
            <div className="skill-index">{String(index + 1).padStart(2, '0')}</div>
            <p className="eyebrow">{group.level}</p>
            <h3>{group.name}</h3>
            <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </motion.article>
        ))}
      </div>
      <p className="skills-note">Skill labels distinguish professional experience from learning and project work; no unsupported proficiency percentages are shown.</p>
    </section>
  )
}
