'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

function FloatingOrb({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.div
      className={`glow-orb ${className}`}
      animate={{
        x: [0, 100, -50, 0],
        y: [0, -80, 50, 0],
        scale: [1, 1.2, 0.8, 1],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    />
  )
}

export function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)
  const [particles, setParticles] = useState<number[]>([])

  useEffect(() => {
    setMounted(true)
    setParticles(Array.from({ length: 30 }, (_, i) => i))
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-void" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59,130,246,0.08) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <FloatingOrb className="w-96 h-96 bg-primary top-0 -left-48" delay={0} />
      <FloatingOrb className="w-80 h-80 bg-accent top-1/3 right-0" delay={5} />
      <FloatingOrb className="w-72 h-72 bg-purple bottom-0 left-1/3" delay={10} />

      {mounted && (
        <div className="absolute inset-0">
          {particles.map(id => {
            const randomX = Math.random() * 100
            const randomDuration = 15 + Math.random() * 20
            const randomSize = 1 + Math.random() * 2
            return (
              <motion.div
                key={id}
                className="absolute rounded-full bg-primary/30"
                style={{
                  width: randomSize,
                  height: randomSize,
                  left: `${randomX}%`,
                  bottom: '-10px',
                }}
                animate={{
                  y: [0, -2000],
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  duration: randomDuration,
                  repeat: Infinity,
                  delay: id * 0.5,
                  ease: 'linear',
                }}
              />
            )
          })}
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </div>
  )
}
