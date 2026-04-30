'use client'

import { motion } from 'framer-motion'
import { Check, X, TrendingUp, Users, Sparkles } from 'lucide-react'

const plans = [
  {
    tier: 'Free',
    price: '$0',
    period: 'forever',
    popular: false,
    features: [
      { text: '100 AI cards / month', on: true },
      { text: '5 PDF uploads', on: true },
      { text: 'Chat tutor (20 q/day)', on: true },
      { text: 'Basic Anki export', on: true },
      { text: 'NBME vignettes', on: false },
      { text: 'Weakness detection', on: false },
      { text: 'Exam prediction', on: false },
    ],
    cta: 'Start Free',
  },
  {
    tier: 'Pro',
    price: '$17',
    period: '/month · billed annually',
    popular: true,
    features: [
      { text: 'Unlimited cards', on: true },
      { text: 'Unlimited PDF uploads', on: true },
      { text: 'Unlimited chat tutor', on: true },
      { text: 'NBME vignette generator', on: true },
      { text: 'Weakness detection', on: true },
      { text: 'Full Anki + CSV export', on: true },
      { text: 'Exam prediction engine', on: false },
    ],
    cta: 'Start Pro — $17/mo',
  },
  {
    tier: 'Elite',
    price: '$39',
    period: '/month · billed annually',
    popular: false,
    features: [
      { text: 'Everything in Pro', on: true },
      { text: 'Exam prediction engine', on: true },
      { text: 'AI study plan generator', on: true },
      { text: 'Priority AI processing', on: true },
      { text: 'API access (1k calls/mo)', on: true },
      { text: 'Dedicated support', on: true },
      { text: 'AnKing deck integration', on: true },
    ],
    cta: 'Go Elite',
  },
]

const projections = [
  { title: 'Month 6 Target', amount: '$8,400', color: 'text-accent-glow', desc: '500 Free → 350 Pro → 50 Elite\nMRR at 70% conversion', icon: TrendingUp },
  { title: 'Month 12 Target', amount: '$42,000', color: 'text-primary-glow', desc: '2,000 Free → 1,500 Pro → 200 Elite\nWord-of-mouth flywheel active', icon: Users },
  { title: 'Growth Engine', amount: 'Organic', color: 'text-purple-glow', desc: 'Reddit · Twitter/X · Discord · Instagram\nReferral: 1 free month per invite', icon: Sparkles },
]

export default function PricingPage() {
  return (
    <div className="pt-28 pb-20 px-4 animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="section-label">Pricing</span>
          <h1 className="section-title mb-2">Invest in your score.</h1>
          <p className="section-desc mb-12">Start free. Upgrade when you're ready to dominate.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 mb-16">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.tier}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-7 relative ${plan.popular ? 'border-primary/30 ring-1 ring-primary/10' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-white text-[10px] mono font-semibold px-4 py-1 rounded-full tracking-wider">
                  Most Popular
                </div>
              )}

              <p className="mono text-[10px] text-text-muted tracking-wider uppercase mb-3">{plan.tier}</p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-black text-text-primary tracking-tight">{plan.price}</span>
              </div>
              <p className="mono text-xs text-text-muted mb-6">{plan.period}</p>

              <div className="space-y-2.5 mb-7">
                {plan.features.map((f, j) => (
                  <div key={j} className={`flex items-center gap-3 text-sm ${f.on ? 'text-text-secondary' : 'text-text-muted/40'}`}>
                    {f.on ? (
                      <Check className="w-4 h-4 text-accent-glow flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-text-muted/30 flex-shrink-0" />
                    )}
                    <span>{f.text}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${
                plan.popular
                  ? 'bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-lg hover:shadow-primary/30'
                  : 'border border-border/50 text-text-secondary hover:border-primary/30 hover:text-text-primary'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <span className="section-label">Projections</span>
          <h2 className="text-2xl font-bold mb-6">Revenue Model</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {projections.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-surfaceLight/50 flex items-center justify-center">
                      <p.icon className="w-5 h-5 text-text-muted" />
                    </div>
                    <p className="mono text-[10px] text-text-muted tracking-wider uppercase">{p.title}</p>
                  </div>
                  <div className={`text-3xl font-black tracking-tight ${p.color} mb-3`}>{p.amount}</div>
                  <p className="text-sm text-text-secondary whitespace-pre-line leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
