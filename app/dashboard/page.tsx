'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Activity, Brain, Clock, TrendingUp, BookOpen, FileText, MessageSquare, Layers, BarChart3, Eye, Zap } from 'lucide-react'

const navSections = [
  { label: 'Platform', items: [{ name: 'Dashboard', icon: Activity, active: true }, { name: 'Chat Tutor', icon: MessageSquare }, { name: 'Card Generator', icon: Layers }, { name: 'NBME Mode', icon: FileText }, { name: 'Study Mode', icon: BookOpen }] },
  { label: 'Decks', items: [{ name: 'Cardiology' }, { name: 'Renal' }, { name: 'Neurology' }, { name: 'Heme/Onc' }] },
  { label: 'Analytics', items: [{ name: 'Weakness Radar', icon: Eye }, { name: 'Exam Forecast', icon: Zap }] },
]

const stats = [
  { num: '847', color: 'text-accent-glow', label: 'Total Cards', delta: '+32 this week', dir: 'up' },
  { num: '73%', color: 'text-primary-glow', label: 'Retention', delta: '+4% vs last week', dir: 'up' },
  { num: '18', color: 'text-red-400', label: 'Due Today', delta: '+6 overdue', dir: 'down' },
  { num: '156', color: 'text-yellow-400', label: 'Cards / Week', delta: '+12 vs avg', dir: 'up' },
]

const subjects = [
  { name: 'Cardiology', pct: 82, color: 'bg-primary' },
  { name: 'Renal', pct: 58, color: 'bg-red-500' },
  { name: 'Pulmonology', pct: 75, color: 'bg-accent' },
  { name: 'Neurology', pct: 61, color: 'bg-yellow-500' },
  { name: 'Heme/Onc', pct: 88, color: 'bg-accent' },
]

const recentCards = [
  { type: 'cloze', yield: '10/10', content: 'Most common cause of systolic HF is [ischemic HD]' },
  { type: 'vignette', yield: '9/10', content: '67yo man, dyspnea, S3, BNP 1400. Next best step?' },
  { type: 'basic', yield: '8/10', content: 'What does an S3 gallop indicate?' },
]

const upcoming = [
  { name: 'Cardiology — Heart Failure', count: 42, due: '18 due today', urgency: 'today' },
  { name: 'Renal — Tubular Disorders', count: 28, due: '12 due tomorrow', urgency: 'soon' },
  { name: 'Neurology — Stroke', count: 31, due: '9 due in 3d', urgency: 'ok' },
  { name: 'ID — Meningitis', count: 24, due: '5 due in 5d', urgency: 'ok' },
]

const chartData = [45, 78, 62, 88, 55, 92, 71]
const chartDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const typeClasses: Record<string, string> = {
  cloze: 'bg-primary/10 border border-primary/20 text-primary-glow',
  vignette: 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400',
  basic: 'bg-accent/10 border border-accent/20 text-accent-glow',
}

const urgencyClasses: Record<string, string> = { today: 'text-red-400', soon: 'text-yellow-400', ok: 'text-accent-glow' }

export default function DashboardPage() {
  const [examTarget, setExamTarget] = useState('Step 2')
  const max = Math.max(...chartData)

  return (
    <div className="pt-16 animate-fade-in-up">
      <div className="flex min-h-screen">
        <div className="hidden lg:block w-56 flex-shrink-0">
          <div className="bg-surface/50 border-r border-border/50 min-h-screen p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-8 px-2">
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                  <span className="text-white font-bold text-xs">S</span>
                </div>
                <div className="absolute -right-1 -bottom-1 w-2.5 h-2.5 rounded-full bg-accent" />
              </div>
              <span className="font-bold text-base">SL<span className="text-accent">MX</span></span>
            </div>

            <nav className="flex-1 space-y-5">
              {navSections.map(section => (
                <div key={section.label}>
                  <p className="mono text-[10px] text-text-muted tracking-wider uppercase px-2 mb-2">{section.label}</p>
                  <div className="space-y-0.5">
                    {section.items.map((item: any) => {
                      const Icon = item.icon
                      return (
                        <button
                          key={item.name}
                          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-all ${
                            item.active
                              ? 'bg-primary/10 text-text-primary border border-primary/20'
                              : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                          }`}
                        >
                          {Icon && <Icon className="w-3.5 h-3.5" />}
                          {!Icon && <div className={`w-1.5 h-1.5 rounded-full ${item.active ? 'bg-accent' : 'bg-current opacity-30'}`} />}
                          {item.name}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="pt-4 border-t border-border/30 mt-auto">
              <p className="mono text-[10px] text-text-muted tracking-wider uppercase mb-2 px-2">Exam Target</p>
              <div className="flex gap-1">
                {['Step 1', 'Step 2', 'Step 3'].map(step => (
                  <button
                    key={step}
                    onClick={() => setExamTarget(step)}
                    className={`flex-1 px-2 py-1.5 rounded-lg text-[10px] mono font-medium transition-all ${
                      examTarget === step
                        ? 'bg-primary border border-primary text-white'
                        : 'border border-border/50 text-text-muted hover:border-primary/30'
                    }`}
                  >
                    {step}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 p-6">
          <div className="glass rounded-xl px-6 py-4 flex items-center justify-between mb-6">
            <div>
              <h1 className="text-lg font-semibold text-text-primary">Good morning, Sallam.</h1>
              <p className="mono text-xs text-text-muted">47 days to exam · 18 cards due today</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="mono text-xs px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400">28-day streak</span>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-sm font-bold text-white">S</div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <div className="glass-card p-5">
                  <div className={`text-2xl font-bold tracking-tight ${s.color}`}>{s.num}</div>
                  <div className="mono text-[10px] text-text-muted mt-1">{s.label}</div>
                  <div className={`mono text-[10px] mt-1.5 flex items-center gap-1 ${s.dir === 'up' ? 'text-accent-glow' : 'text-red-400'}`}>
                    <TrendingUp className="w-3 h-3" />{s.delta}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5 mb-5">
            <div className="glass-card p-5">
              <p className="mono text-[10px] text-text-muted uppercase tracking-wider mb-4">Retention by Subject</p>
              {subjects.map(sub => (
                <div key={sub.name} className="flex items-center gap-3 mb-3">
                  <span className="mono text-[11px] text-text-secondary min-w-[85px]">{sub.name}</span>
                  <div className="flex-1 h-1.5 bg-surfaceLight/50 rounded-full overflow-hidden">
                    <motion.div className={`h-full rounded-full ${sub.color}`} initial={{ width: 0 }} animate={{ width: `${sub.pct}%` }} transition={{ duration: 1, delay: 0.3 }} />
                  </div>
                  <span className={`mono text-[11px] min-w-[32px] text-right ${sub.pct >= 80 ? 'text-accent-glow' : sub.pct >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{sub.pct}%</span>
                </div>
              ))}

              <div className="mt-5 pt-4 border-t border-border/30">
                <p className="mono text-[10px] text-text-muted uppercase tracking-wider mb-3">Weekly Reviews</p>
                <div className="flex items-end gap-1.5 h-14">
                  {chartData.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <motion.div className="w-full rounded-sm" initial={{ height: 0 }} animate={{ height: `${Math.round((v / max) * 44)}px` }} transition={{ duration: 0.6, delay: 0.5 + i * 0.05 }} style={{ background: v === max ? 'var(--accent)' : 'var(--border)' }} />
                      <span className="mono text-[9px] text-text-muted">{chartDays[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card p-5">
              <p className="mono text-[10px] text-text-muted uppercase tracking-wider mb-4">Recent Cards</p>
              <div className="space-y-3">
                {recentCards.map((card, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="bg-surfaceLight/30 border border-border/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`mono text-[9px] px-2 py-0.5 rounded-md ${typeClasses[card.type]}`}>{card.type}</span>
                      <span className="mono text-[10px] text-accent-glow ml-auto">{card.yield}</span>
                    </div>
                    <p className="text-sm text-text-primary leading-relaxed">{card.content}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-5">
            <p className="mono text-[10px] text-text-muted uppercase tracking-wider mb-4">Upcoming Due — by Deck</p>
            <div className="space-y-2">
              {upcoming.map((u, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.08 }} className="flex items-center gap-4 px-4 py-3 bg-surfaceLight/30 rounded-xl">
                  <Brain className="w-4 h-4 text-text-muted flex-shrink-0" />
                  <span className="text-sm text-text-primary flex-1">{u.name}</span>
                  <span className="mono text-[11px] text-text-muted">{u.count} cards</span>
                  <span className={`mono text-[11px] font-medium ${urgencyClasses[u.urgency]}`}>{u.due}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
