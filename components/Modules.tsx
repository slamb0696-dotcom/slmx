'use client'

import { motion } from 'framer-motion'
import { Layers, FileText, MessageSquare, Presentation } from 'lucide-react'

const modules = [
  {
    icon: Layers,
    title: 'Anki Integration',
    desc: 'Generate cloze, basic, and mechanism-chain cards. Export to .apkg. Each card tagged with yield score and cognitive level.',
    stats: '3.2M+ cards generated',
    color: 'text-primary-glow',
    bg: 'bg-primary/5',
    border: 'border-primary/20',
  },
  {
    icon: FileText,
    title: 'Question Banks',
    desc: 'NBME-style 5-choice vignettes with detailed explanations, distractor logic, and test-taking strategy built in.',
    stats: '50K+ questions created',
    color: 'text-accent-glow',
    bg: 'bg-accent/5',
    border: 'border-accent/20',
  },
  {
    icon: MessageSquare,
    title: 'Notes System',
    desc: 'AI-powered note extraction from any source. Auto-organized by topic, tagged by Step, linked to related concepts.',
    stats: '800K+ notes processed',
    color: 'text-purple-glow',
    bg: 'bg-purple/5',
    border: 'border-purple/20',
  },
  {
    icon: Presentation,
    title: 'Visual Slides',
    desc: 'Upload pathology images, ECGs, and diagrams. SLMX extracts key patterns and creates visual memory anchors.',
    stats: '12K+ images analyzed',
    color: 'text-primary-glow',
    bg: 'bg-primary/5',
    border: 'border-primary/20',
  },
]

export function Modules() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">Content Modules</span>
          <h2 className="section-title">
            Your complete<br />
            <span className="gradient-text">study ecosystem.</span>
          </h2>
          <p className="section-desc mx-auto">
            Four integrated modules that work together seamlessly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {modules.map((mod, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={`glass-card p-7 group cursor-pointer ${mod.border}`}>
                <div className="flex items-start gap-5">
                  <div className={`w-14 h-14 rounded-xl ${mod.bg} flex items-center justify-center flex-shrink-0`}>
                    <mod.icon className={`w-6 h-6 ${mod.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text-primary mb-1.5">{mod.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-3">{mod.desc}</p>
                    <div className={`inline-flex items-center gap-2 text-xs font-medium ${mod.color}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${mod.color.replace('text-', 'bg-')}`} />
                      {mod.stats}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
