"use client"

import { useEffect, useState } from "react"

export default function Header() {
  console.log("Header component is rendering!")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const handleMouseMove = () => {
      setIsVisible(true)
      clearTimeout(timeoutId)

      // Hide header after 3 seconds of no mouse movement
      timeoutId = setTimeout(() => {
        setIsVisible(false)
      }, 3000)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <header
          style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '1rem',
      zIndex: 50,
      transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
      transition: 'transform 0.3s ease-in-out'
    }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '80rem', margin: '0 auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img src="/logo.svg" alt="Illusion Logo" style={{ width: '2.5rem', height: '2.5rem' }} />
            <span style={{ color: 'white', fontWeight: '600', fontSize: '1.125rem', fontFamily: 'monospace' }}>illusion</span>
          </div>

        <span 
          style={{ 
            color: 'white', 
            fontFamily: 'monospace', 
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
          onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
          onClick={() => window.open('mailto:hello@illusion.ai', '_blank')}
        >
          contact
        </span>
      </div>
    </header>
  )
}
