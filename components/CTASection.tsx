'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function CTASection() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-purple/10" />
        <div className="glow-orb w-96 h-96 bg-primary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="mono text-xs text-text-muted tracking-widest uppercase mb-4 block">
            Your exam is coming.
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Every day of passive reading<br />
            is a day <span className="gradient-text">wasted.</span>
          </h2>
          <p className="text-lg text-text-secondary mb-8 max-w-lg mx-auto">
            Start converting your content into mastery. Join 12,400+ students who already switched.
          </p>
          <button className="btn-primary text-base px-10 py-4">
            <span className="flex items-center gap-2">Start Free — No Card Needed <ArrowRight className="w-4 h-4" /></span>
          </button>
          <p className="mono text-xs text-text-muted mt-4">Free · 100 cards/month · No commitment</p>
        </motion.div>
      </div>
    </section>
  )
}
