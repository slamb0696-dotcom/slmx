'use client'

import { motion } from 'framer-motion'
import { AnimatedBackground } from '@/components/AnimatedBackground'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const stats = [
  { value: '12,400+', label: 'Active Students' },
  { value: '3.2M+', label: 'Cards Generated' },
  { value: '250+', label: 'Avg Step Score' },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">
            <Sparkles className="w-4 h-4 text-primary-glow" />
            <span className="text-sm text-primary-glow font-medium">Sallam · Learning · Memory · Exponential</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6"
          >
            <span className="gradient-text-warm">Master Medicine.</span>
            <br />
            <span className="gradient-text">Exponentially.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            SLMX transforms how you learn, memorize, and dominate USMLE.
            AI-powered memory systems that turn passive reading into exam mastery.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 justify-center mb-16">
            <button className="btn-primary text-base px-8 py-4">
              <span className="flex items-center gap-2">Start Learning <ArrowRight className="w-4 h-4" /></span>
            </button>
            <button className="btn-secondary text-base px-8 py-4">
              <span className="flex items-center gap-2"><Zap className="w-4 h-4" /> Explore System</span>
            </button>
          </motion.div>

          <motion.div
            variants={item}
            className="flex flex-wrap gap-8 sm:gap-12 justify-center pt-8 border-t border-border/50"
          >
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-text-primary">{stat.value}</div>
                <div className="text-xs text-text-muted font-medium mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-border/50 flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </div>
    </section>
  )
}
