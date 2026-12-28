import { useMemo, useState, type KeyboardEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Cpu, Database, Flag, FlaskConical, Layers3, Mail, Server } from 'lucide-react'

const locations = [
  { id: 'about', title: 'PLAYER PROFILE', subtitle: 'Meet the developer', x: 16, y: 29, icon: Flag, color: 'mint' },
  { id: 'experience', title: 'WORKSHOP', subtitle: 'Experience & systems', x: 39, y: 20, icon: Server, color: 'orange' },
  { id: 'skills', title: 'LOADOUT', subtitle: 'Skills & tools', x: 67, y: 26, icon: Layers3, color: 'purple' },
  { id: 'education', title: 'ORIGIN POINT', subtitle: 'Education', x: 84, y: 50, icon: Database, color: 'pink' },
  { id: 'projects', title: 'BUILD ZONE', subtitle: 'Featured projects', x: 68, y: 76, icon: Cpu, color: 'yellow' },
  { id: 'contact', title: 'COMMUNITY GATE', subtitle: 'Contact Kiran', x: 29, y: 77, icon: Mail, color: 'blue' },
  { id: 'home', title: 'AI LAB', subtitle: 'Research & interests', x: 13, y: 55, icon: FlaskConical, color: 'mint' },
]

const START = { x: 49, y: 50 }

export default function GameWorld() {
  const [player, setPlayer] = useState(START)
  const [selected, setSelected] = useState<string | null>(null)
  const [cleared, setCleared] = useState(() => new Set<string>())

  const nearest = useMemo(() => locations.reduce<{ id: string; distance: number } | null>((best, location) => {
    const distance = Math.hypot((player.x - location.x) * 0.8, player.y - location.y)
    return !best || distance < best.distance ? { id: location.id, distance } : best
  }, null), [player])
  const nearby = nearest && nearest.distance < 17
    ? locations.find(location => location.id === nearest.id) || null
    : null

  const move = (key: string) => {
    const directions: Record<string, [number, number]> = {
      arrowup: [0, -4], w: [0, -4], arrowdown: [0, 4], s: [0, 4],
      arrowleft: [-4, 0], a: [-4, 0], arrowright: [4, 0], d: [4, 0],
    }
    const direction = directions[key.toLowerCase()]
    if (!direction) return
    setPlayer(current => ({
      x: Math.max(6, Math.min(94, current.x + direction[0])),
      y: Math.max(12, Math.min(88, current.y + direction[1])),
    }))
  }

  const enter = (id: string) => {
    setSelected(id)
    setCleared(current => new Set(current).add(id))
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 280)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const key = event.key.toLowerCase()
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
      event.preventDefault()
      move(key)
    } else if (key === 'e' && nearby) {
      event.preventDefault()
      enter(nearby.id)
    }
  }

  return (
    <section className="game-world-section" aria-label="Interactive portfolio map">
      <div className="world-toolbar">
        <div className="world-title"><span className="world-live" /> <b>PORTFOLIO WORLD</b><span> / EXPLORATION MODE</span></div>
        <div className="world-stats"><span>SECTORS <b>{cleared.size}/{locations.length}</b></span><span>PIXEL RUNNER <b>ONLINE</b></span></div>
      </div>
      <div
        className="game-world"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onClick={() => document.getElementById('game-world')?.focus()}
        id="game-world"
        aria-label="Game map. Use WASD or arrow keys to move. Press E near a location."
      >
        <div className="world-sky" />
        <div className="world-sun" />
        <div className="world-hill hill-back" />
        <div className="world-hill hill-front" />
        <div className="world-grid" />
        <svg className="world-paths" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <path d="M490 250 C390 220 310 180 160 145 S80 210 130 275 C220 335 280 395 300 390 S450 340 550 380 S710 425 680 380 S700 280 840 250 S740 165 670 130 S500 145 390 100" />
          <path className="path-glow" d="M490 250 C390 220 310 180 160 145 S80 210 130 275 C220 335 280 395 300 390 S450 340 550 380 S710 425 680 380 S700 280 840 250 S740 165 670 130 S500 145 390 100" />
        </svg>
        <span className="world-label label-one">SECTOR 01 · THE ORIGIN</span>
        <span className="world-label label-two">SECTOR 02 · SYSTEMS</span>
        <span className="world-label label-three">SECTOR 03 · THE LAB</span>
        {locations.map(location => {
          const Icon = location.icon
          const isNear = nearby?.id === location.id
          return (
            <button
              key={location.id}
              className={`world-location ${location.color} ${isNear ? 'nearby' : ''} ${cleared.has(location.id) ? 'cleared' : ''}`}
              style={{ left: `${location.x}%`, top: `${location.y}%` }}
              onClick={(event) => { event.stopPropagation(); enter(location.id) }}
              aria-label={`Enter ${location.title}: ${location.subtitle}`}
            >
              <span className="location-icon"><Icon /></span>
              <span className="location-copy"><b>{location.title}</b><small>{location.subtitle}</small></span>
              {cleared.has(location.id) && <span className="location-check">✓</span>}
            </button>
          )
        })}
        <div className="world-player" style={{ left: `${player.x}%`, top: `${player.y}%` }} aria-label="Player character">
          <span className="player-shadow" /><span className="player-sprite"><i /><b /></span><small>YOU</small>
        </div>
        {nearby && <div className="nearby-prompt"><span>INTERACT</span><kbd>E</kbd><b>{nearby.title}</b></div>}
        {selected && <div className="sector-toast">ENTERING {locations.find(location => location.id === selected)?.title}</div>}
      </div>
      <div className="world-controls">
        <div className="keyboard-controls"><span className="key-cluster"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>MOVE</span><span className="control-divider" /><span><kbd>ARROWS</kbd> MOVE</span><span className="control-divider" /><span><kbd>E</kbd> ENTER NEARBY PORTAL</span></div>
        <div className="mobile-pad" aria-label="Movement controls">
          <button onClick={() => move('arrowup')} aria-label="Move up"><ArrowUp /></button>
          <span><button onClick={() => move('arrowleft')} aria-label="Move left"><ArrowLeft /></button><button onClick={() => move('arrowdown')} aria-label="Move down"><ArrowDown /></button><button onClick={() => move('arrowright')} aria-label="Move right"><ArrowRight /></button></span>
          {nearby && <button className="mobile-enter" onClick={() => enter(nearby.id)}>ENTER</button>}
        </div>
      </div>
      <p className="world-footnote">Prefer browsing? Every portal is clickable. Your keyboard works after selecting the map.</p>
    </section>
  )
}
