import { useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'

const questions = [
  'Tell me about Kiran.',
  'What are his technical skills?',
  'Explain his professional experience.',
  'What projects has he developed?',
  'What is his AI/ML knowledge?',
  'How can I contact him?',
]

function answer(message: string) {
  const text = message.toLowerCase()
  if (text.includes('about') || text.includes('who')) return "Kiran Havalad is a software developer focused on backend engineering, scalable applications, distributed systems, and exploring AI/ML technologies."
  if (text.includes('skill') || text.includes('technolog')) return 'His backend skills include Go, Python, FastAPI, REST APIs, microservices, MongoDB, Kafka, Redis, and WebSockets. He is also developing skills in React and AI/ML concepts.'
  if (text.includes('experience') || text.includes('work')) return 'Kiran has backend development experience associated with KeeHoo, TempleAdmin, and DigiDevalaya, including APIs, integrations, microservices, messaging, and real-time systems.'
  if (text.includes('project')) return 'Featured projects include an AI Knowledge Assistant using RAG, DataPulse for data intelligence and ML, and a Salary Prediction machine learning project.'
  if (text.includes('ai') || text.includes('machine') || text.includes('ml')) return 'Kiran is actively learning Machine Learning, Deep Learning fundamentals, LLMs, RAG, embeddings, vector databases, AI agents, and MCP.'
  if (text.includes('contact') || text.includes('email') || text.includes('linkedin')) return 'You can use the Contact section to find Kiran’s available email, LinkedIn, GitHub, and phone details.'
  return "I don't have that information right now. Please contact Kiran directly for more details."
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([{ from: 'bot', text: "Hey! Welcome to Kiran's portfolio. I'm here to help you learn about Kiran's experience, technical skills, projects, and expertise. What would you like to know?" }])

  const send = (text: string) => {
    if (!text.trim()) return
    setMessages(current => [...current, { from: 'user', text }])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      setMessages(current => [...current, { from: 'bot', text: answer(text) }])
      setTyping(false)
    }, 500)
  }

  return (
    <div className={`chatbot ${open ? 'open' : ''}`}>
      {open && (
        <div className="chat-panel">
          <header><div><span className="status-dot" /><div><strong>Ask Kiran's Portfolio</strong><small>Frontend assistant</small></div></div><button onClick={() => setOpen(false)} aria-label="Close chatbot"><X /></button></header>
          <div className="chat-messages">
            {messages.map((message, i) => <div className={`message ${message.from}`} key={i}>{message.text}</div>)}
            {typing && <div className="message bot typing"><span /><span /><span /></div>}
          </div>
          {messages.length < 3 && <div className="suggestions">{questions.map(question => <button key={question} onClick={() => send(question)}>{question}</button>)}</div>}
          <form onSubmit={event => { event.preventDefault(); send(input) }}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about Kiran..." aria-label="Chat message" />
            <button type="submit" aria-label="Send message"><Send /></button>
          </form>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close chat' : 'Open chat'}>
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  )
}
