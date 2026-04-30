'use client'

import { motion } from 'framer-motion'
import { Star, TrendingUp } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah K.',
    school: 'Johns Hopkins SOM',
    score: 'Step 1: 268',
    text: 'SLMX replaced my entire Anki workflow. The AI-generated cards were higher yield than anything I could make manually. Scored 268 on Step 1.',
    avatar: 'S',
    gradient: 'from-primary to-accent',
  },
  {
    name: 'Marcus T.',
    school: 'Stanford Medicine',
    score: 'Step 2 CK: 272',
    text: 'The NBME vignette engine is insane. Questions felt identical to the real exam. Weakness detection saved me from failing Renal.',
    avatar: 'M',
    gradient: 'from-accent to-purple',
  },
  {
    name: 'Priya R.',
    school: 'Columbia Vagelos',
    score: 'Step 2 CK: 265',
    text: '47 days of using SLMX. Went from 60% on NBME 25 to 82% on NBME 29. The spaced repetition + AI combo is unreal.',
    avatar: 'P',
    gradient: 'from-purple to-primary',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export function Testimonials() {
  return (
    <section className="relative py-24 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">Results</span>
          <h2 className="section-title">
            Trusted by students who<br />
            <span className="gradient-text">refuse to average.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid md:grid-cols-3 gap-5"
        >
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={item}>
              <div className="glass-card p-7 h-full flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>

                <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-6">"{t.text}"</p>

                <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold`}>
                    {t.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-text-primary">{t.name}</div>
                    <div className="text-xs text-text-muted">{t.school}</div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-accent-glow">
                    <TrendingUp className="w-3 h-3" />
                    {t.score}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
