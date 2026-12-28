import { useState, type FormEvent } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { socialLinks } from '../data/portfolio'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <div className="section-heading"><span>06 / Contact</span><h2>Let's build something <em>meaningful.</em></h2></div>
        <p>For backend engineering, product discussions, AI/ML projects, or opportunities, feel free to reach out.</p>
        <div className="contact-links">
          {socialLinks.email && <a href={`mailto:${socialLinks.email}`}><Mail /> Email</a>}
          {socialLinks.linkedin && <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>}
          {socialLinks.github && <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>}
          {!socialLinks.email && !socialLinks.linkedin && !socialLinks.github && <p className="placeholder-text">Add email, LinkedIn, and GitHub links in the portfolio data file.</p>}
        </div>
      </div>
      <form className="contact-form glass-card" onSubmit={submit}>
        <div className="form-row">
          <label>Full name<input required name="name" placeholder="Your name" /></label>
          <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
        </div>
        <label>Subject<input required name="subject" placeholder="Project or opportunity" /></label>
        <label>Message<textarea required name="message" rows={5} placeholder="Tell me about your idea..." /></label>
        <button type="submit">Send message <Send /></button>
        {sent && <p className="success" role="status">Message form completed. This is a frontend demo; no email was sent.</p>}
      </form>
    </section>
  )
}
