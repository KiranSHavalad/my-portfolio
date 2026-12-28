import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1000)
    return () => window.clearTimeout(timer)
  }, [])
  if (!visible) return null
  return (
    <div className="loading-screen">
      <div className="loader-mark"><span>K</span><i /></div>
      <p>INITIALIZING SYSTEM</p>
    </div>
  )
}
