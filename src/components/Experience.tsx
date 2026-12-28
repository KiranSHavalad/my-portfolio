import { motion } from 'framer-motion'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-heading"><span>02 / Experience</span><h2>Building at the <em>system level.</em></h2></div>
      <div className="timeline">
        {experience.map((item, index) => (
          <motion.article className="timeline-item" key={item.company}
            initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
            <div className="glass-card timeline-card">
              <div className="card-top">
                <div><p className="eyebrow">Professional Experience</p><h3>{item.company}</h3></div>
                <div className="duration">{item.duration || 'Duration editable'}</div>
              </div>
              {item.title && <p className="role">{item.title}</p>}
              <ul>{item.responsibilities.map(text => <li key={text}>{text}</li>)}</ul>
              <div className="tech-row">{item.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
              <p className="contribution"><strong>Major contribution:</strong> {item.contribution}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
