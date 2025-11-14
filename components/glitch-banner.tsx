'use client'

import { useEffect, useState } from 'react'

export function GlitchBanner() {
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 300)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-16 overflow-hidden border-y border-border/40">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5" />
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h2 
              className={`font-mono text-3xl md:text-4xl font-bold tracking-tighter ${
                glitch ? 'glitch-text' : ''
              }`}
              data-text="Limited Edition Drop"
            >
              Limited Edition Drop
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Exclusive pieces designed for those who dare to stand out. Available for 48 hours only.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex gap-4 font-mono text-center">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">23</span>
                <span className="text-xs text-muted-foreground uppercase">Hours</span>
              </div>
              <span className="text-3xl text-muted-foreground">:</span>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">45</span>
                <span className="text-xs text-muted-foreground uppercase">Minutes</span>
              </div>
              <span className="text-3xl text-muted-foreground">:</span>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">12</span>
                <span className="text-xs text-muted-foreground uppercase">Seconds</span>
              </div>
            </div>
            <button className="text-sm font-mono text-foreground hover:text-accent transition-colors underline underline-offset-4">
              Shop Now →
            </button>
          </div>
        </div>
      </div>

      {/* Glitch effect overlay */}
      {glitch && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-accent/10 mix-blend-overlay animate-pulse" />
        </div>
      )}
    </section>
  )
}
