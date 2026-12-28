import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'], ['About', 'about'], ['Experience', 'experience'],
  ['Skills', 'skills'], ['Education', 'education'], ['Projects', 'projects'], ['Contact', 'contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    links.forEach(([, id]) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <button className="brand" onClick={() => navigate('home')} aria-label="Go to home">
        <span>K</span> KIRAN
      </button>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(([label, id]) => (
          <button key={id} className={active === id ? 'active' : ''} onClick={() => navigate(id)}>{label}</button>
        ))}
      </div>
    </nav>
  )
}
