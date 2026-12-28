import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { socialLinks } from '../data/portfolio'

export default function Footer() {
  return (
    <footer>
      <div><strong>KH<span>/</span></strong><p>Designed and developed by Kiran Havalad</p></div>
      <div className="footer-links">
        {socialLinks.linkedin && <a href={socialLinks.linkedin} aria-label="LinkedIn"><Linkedin /></a>}
        {socialLinks.github && <a href={socialLinks.github} aria-label="GitHub"><Github /></a>}
        {socialLinks.email && <a href={`mailto:${socialLinks.email}`} aria-label="Email"><Mail /></a>}
      </div>
      <p>© {new Date().getFullYear()} Kiran Havalad</p>
      <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp /></button>
    </footer>
  )
}
