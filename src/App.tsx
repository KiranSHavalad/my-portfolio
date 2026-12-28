import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import Navbar from './components/Navbar'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Chatbot from './components/Chatbot'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import GameWorld from './components/GameWorld'
import { education, socialLinks } from './data/portfolio'

export default function App() {
  return (
    <>
      <LoadingScreen />
      <div className="ambient-grid" />
      <Navbar />
      <main>
        <section id="home" className="hero">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <p className="hero-kicker"><span /> PLAYER ONE <b>·</b> BACKEND DEVELOPER / AI EXPLORER</p>
            <h1>Kiran Havalad<br /><em>Developer. Builder. Explorer.</em></h1>
            <p className="subtitle">Go <b>·</b> Python <b>·</b> Distributed Systems <b>·</b> AI/ML</p>
            <p className="hero-description">Welcome to my world. Explore the places I build, the systems I work with, and the ideas I’m learning. Move with WASD or arrow keys—or click any portal to jump straight in.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => document.getElementById('game-world')?.focus()}>Start exploring <ArrowDown /></button>
              <a className="secondary-button" href={socialLinks.resume || '#'} download={Boolean(socialLinks.resume)}>Download Resume <Download /></a>
            </div>
          </motion.div>
          <GameWorld />
        </section>

        <section id="about" className="section about-section">
          <div className="section-heading"><span>01 / Profile</span><h2>Engineering logic.<em> Exploring intelligence.</em></h2></div>
          <div className="about-grid">
            <div className="glass-card about-lead">
              <p className="quote-mark">“</p>
              <p>I'm a software developer focused on backend engineering, scalable application development, and modern distributed systems.</p>
            </div>
            <div className="about-copy">
              <p>My professional experience includes Go, Python, REST APIs, MongoDB, microservices, Kafka, Redis, WebSockets, payment integrations, notification systems, and third-party integrations.</p>
              <p>Apart from professional development, I'm actively exploring Machine Learning, Generative AI, Large Language Models, Retrieval-Augmented Generation, AI Agents, and modern AI architectures.</p>
              <p>I believe in continuous learning, building practical projects, and developing technology that solves real-world problems.</p>
              <div className="principles"><span>Problem solving</span><span>Continuous learning</span><span>Scalable systems</span></div>
            </div>
          </div>
        </section>

        <Experience />
        <Skills />

        <section id="education" className="section">
          <div className="section-heading"><span>04 / Education</span><h2>Academic <em>foundation.</em></h2></div>
          <div className="education-grid">
            {education.map((item, index) => (
              <motion.article className="education-card glass-card" key={index} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="education-year">{item.year || 'Year'}</div>
                <p className="eyebrow">Degree / Qualification</p>
                <h3>{item.degree || 'Education detail editable'}</h3>
                <p>{item.institution || 'College / University placeholder'}</p>
                <p>{item.specialization || 'Specialization placeholder'}</p>
                {item.achievements.length > 0 && <ul>{item.achievements.map(value => <li key={value}>{value}</li>)}</ul>}
                {item.certifications.length > 0 && <div className="tech-row">{item.certifications.map(value => <span key={value}>{value}</span>)}</div>}
              </motion.article>
            ))}
          </div>
        </section>

        <Projects />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}
