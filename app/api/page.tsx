'use client'

import { motion } from 'framer-motion'

const endpoints = [
  { method: 'POST', path: '/api/v1/chat-pdf', desc: 'Chat with uploaded PDF using RAG', status: 'live' },
  { method: 'POST', path: '/api/v1/generate-anki', desc: 'Generate cloze + basic cards from text', status: 'live' },
  { method: 'POST', path: '/api/v1/generate-nbme', desc: 'Create NBME-style clinical vignette', status: 'live' },
  { method: 'POST', path: '/api/v1/analyze-weakness', desc: 'Detect weak topics from review data', status: 'live' },
  { method: 'POST', path: '/api/v1/upload-pdf', desc: 'Upload, parse, embed and store PDF', status: 'live' },
  { method: 'GET', path: '/api/v1/decks/{user_id}', desc: 'Retrieve all decks and card counts', status: 'live' },
  { method: 'GET', path: '/api/v1/due-cards/{deck_id}', desc: 'Get cards due for review today', status: 'live' },
  { method: 'POST', path: '/api/v1/predict-exam', desc: 'AI exam prediction — top topics', status: 'soon' },
  { method: 'POST', path: '/api/v1/export-apkg', desc: 'Export deck as Anki .apkg file', status: 'soon' },
]

const exampleReq = `{
  "content": "Heart failure: BNP elevated due to ventricular wall stress...",
  "deck_name": "Cardiology — Heart Failure",
  "exam": "Step 2 CK",
  "types": ["cloze", "vignette", "basic"],
  "high_yield_only": true
}`

const tables = [
  { name: 'users', rows: [{ n: 'id', t: 'uuid PK', pk: true }, { n: 'email', t: 'text' }, { n: 'plan', t: 'enum' }, { n: 'exam_target', t: 'text' }, { n: 'created_at', t: 'timestamp' }] },
  { name: 'cards', rows: [{ n: 'id', t: 'uuid PK', pk: true }, { n: 'deck_id', t: 'uuid FK', fk: true }, { n: 'type', t: 'enum' }, { n: 'front', t: 'text' }, { n: 'back', t: 'text' }, { n: 'yield_score', t: 'int' }, { n: 'next_review', t: 'timestamp' }] },
  { name: 'pdf_chunks', rows: [{ n: 'id', t: 'uuid PK', pk: true }, { n: 'user_id', t: 'uuid FK', fk: true }, { n: 'filename', t: 'text' }, { n: 'content', t: 'text' }, { n: 'embedding', t: 'vector(1536)' }, { n: 'page_num', t: 'int' }] },
  { name: 'decks', rows: [{ n: 'id', t: 'uuid PK', pk: true }, { n: 'user_id', t: 'uuid FK', fk: true }, { n: 'name', t: 'text' }, { n: 'subject', t: 'text' }, { n: 'card_count', t: 'int' }, { n: 'color', t: 'text' }] },
  { name: 'review_sessions', rows: [{ n: 'id', t: 'uuid PK', pk: true }, { n: 'user_id', t: 'uuid FK', fk: true }, { n: 'card_id', t: 'uuid FK', fk: true }, { n: 'rating', t: 'enum' }, { n: 'interval_days', t: 'float' }, { n: 'reviewed_at', t: 'timestamp' }] },
  { name: 'weakness_scores', rows: [{ n: 'id', t: 'uuid PK', pk: true }, { n: 'user_id', t: 'uuid FK', fk: true }, { n: 'topic', t: 'text' }, { n: 'retention_pct', t: 'float' }, { n: 'again_count', t: 'int' }, { n: 'last_updated', t: 'timestamp' }] },
]

export default function ApiPage() {
  return (
    <div className="pt-28 pb-20 px-4 animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="section-label">API Documentation</span>
          <h1 className="section-title mb-2">REST Endpoints.</h1>
          <p className="section-desc mb-10">9 endpoints. Full CRUD for cards, decks, PDFs, and analytics.</p>
        </motion.div>

        <div className="flex flex-col gap-2 mb-12">
          {endpoints.map((ep, i) => (
            <motion.div
              key={ep.path}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface/50 border border-border/50 rounded-xl overflow-hidden flex flex-col sm:flex-row"
            >
              <div className={`px-4 py-3 mono text-xs font-semibold min-w-[70px] text-center flex-shrink-0 ${
                ep.method === 'POST' ? 'bg-primary/10 text-primary-glow' : 'bg-accent/10 text-accent-glow'
              }`}>{ep.method}</div>
              <div className="px-4 py-3 mono text-xs text-text-primary flex-1 border-x border-border/30">{ep.path}</div>
              <div className="px-4 py-3 text-xs text-text-secondary min-w-[200px]">{ep.desc}</div>
              <div className={`px-3 py-3 mono text-[10px] flex items-center ${ep.status === 'live' ? 'text-accent-glow' : 'text-yellow-500'}`}>
                {ep.status}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-surface/50 border border-primary/20 rounded-xl p-5 mb-12">
          <p className="mono text-[10px] text-primary-glow tracking-wider uppercase mb-3">Example — POST /generate-anki</p>
          <pre className="mono text-xs text-text-secondary leading-relaxed overflow-x-auto whitespace-pre-wrap">{exampleReq}</pre>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <span className="section-label">Database Schema</span>
          <h2 className="text-2xl font-bold mb-6">Core Tables</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tables.map((table, i) => (
              <motion.div key={table.name} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.08 }}>
                <div className="bg-surface/50 border border-border/50 rounded-xl overflow-hidden">
                  <div className="bg-surfaceLight/50 px-4 py-2.5 mono text-xs font-semibold text-text-primary border-b border-border/30">{table.name}</div>
                  <div>
                    {table.rows.map((row, j) => (
                      <div key={j} className="flex justify-between px-4 py-2 mono text-xs border-t border-border/20">
                        <span className={row.pk ? 'text-yellow-500' : row.fk ? 'text-primary-glow' : 'text-text-secondary'}>{row.n}</span>
                        <span className="text-text-muted text-[10px]">{row.t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
