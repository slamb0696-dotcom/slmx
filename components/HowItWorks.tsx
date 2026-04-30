'use client'

import { motion } from 'framer-motion'
import { BookOpen, Brain, Crown, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: BookOpen,
    num: '01',
    title: 'Learn',
    desc: 'Upload any content — PDFs, notes, UWorld explanations. SLMX parses, chunks, and embeds everything into your personal knowledge base.',
    gradient: 'from-primary to-primary-dark',
  },
  {
    icon: Brain,
    num: '02',
    title: 'Memorize',
    desc: 'AI generates Anki cards with yield scores, spaced repetition scheduling, and cognitive tagging. Your retention compounds daily.',
    gradient: 'from-accent to-primary',
  },
  {
    icon: Crown,
    num: '03',
    title: 'Master',
    desc: 'Practice with NBME-style vignettes. Weakness detection surfaces your gaps. Exam prediction tells you what to study next.',
    gradient: 'from-purple to-accent',
  },
]

export function HowItWorks() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">The System</span>
          <h2 className="section-title">
            Three steps to<br />
            <span className="gradient-text">exam dominance.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 relative">
          <div className="hidden lg:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-primary/30 via-accent/30 to-purple/30" />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative"
            >
              <div className="text-center">
                <div className={`relative inline-flex w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} items-center justify-center mb-6 shadow-2xl`}>
                  <step.icon className="w-8 h-8 text-white" />
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-lg bg-void border border-border flex items-center justify-center">
                    <span className="text-xs font-bold text-text-primary">{step.num}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-text-primary mb-3">{step.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <button className="btn-primary text-base px-8 py-4">
            <span className="flex items-center gap-2">Start Your Journey <ArrowRight className="w-4 h-4" /></span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
