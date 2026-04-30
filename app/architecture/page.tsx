'use client'

import { motion } from 'framer-motion'

const flowRows = [
  {
    cols: [
      { label: 'PDF / DOCX', sub: 'File ingestion', type: 'input' },
      { label: 'Text Input', sub: 'Notes, UWorld', type: 'input' },
      { label: 'Images', sub: 'ECG, Pathology', type: 'input' },
    ],
  },
  {
    cols: [
      { label: 'OCR + Parser', sub: 'pdftotext, Tesseract', type: 'process' },
      { label: 'Text Cleaner', sub: 'Normalize + structure', type: 'process' },
      { label: 'Chunker', sub: '512-token segments', type: 'process' },
    ],
  },
  {
    cols: [
      { label: 'Embedding', sub: 'text-embedding-3', type: 'store' },
      { label: 'Vector Store', sub: 'pgvector / Pinecone', type: 'store' },
      { label: 'Metadata DB', sub: 'PostgreSQL', type: 'store' },
    ],
  },
  {
    cols: [
      { label: 'RAG Retriever', sub: 'Top-k similarity', type: 'ai' },
      { label: 'Claude Sonnet', sub: 'LLM inference', type: 'ai' },
      { label: 'Prompt Router', sub: 'Chat / Cards / NBME', type: 'ai' },
    ],
  },
  {
    cols: [
      { label: 'Chat Answer', sub: 'Structured JSON', type: 'output' },
      { label: 'Cloze Cards', sub: '{{c1::}} format', type: 'output' },
      { label: 'NBME Qs', sub: '5-choice vignette', type: 'output' },
      { label: 'Weakness Map', sub: 'Topic delta scores', type: 'output' },
      { label: 'Anki Export', sub: '.apkg / JSON', type: 'output' },
    ],
  },
]

const typeStyles: Record<string, string> = {
  input: 'border-l-surfaceLight',
  process: 'border-l-primary',
  store: 'border-l-yellow-500',
  ai: 'border-l-primary bg-primary/5',
  output: 'border-l-accent',
}

const stacks = [
  { title: 'Frontend', items: ['Next.js 14', 'Tailwind CSS', 'Framer Motion', 'Inter Font'] },
  { title: 'Backend', items: ['FastAPI (Python)', 'PostgreSQL', 'Redis (cache)', 'Celery (queue)'] },
  { title: 'AI / ML', items: ['Claude Sonnet', 'text-embedding-3', 'pgvector', 'genanki'] },
  { title: 'Infra', items: ['Vercel', 'Railway', 'Cloudflare R2', 'Stripe'] },
]

export default function ArchitecturePage() {
  return (
    <div className="pt-28 pb-20 px-4 animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="section-label">System Architecture</span>
          <h1 className="section-title mb-2">Full data flow.</h1>
          <p className="section-desc mb-12">From upload to mastery — every stage of the SLMX pipeline.</p>
        </motion.div>

        <div className="flex flex-col gap-2 mb-16">
          {flowRows.map((row, ri) => (
            <motion.div
              key={ri}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ri * 0.1 }}
            >
              <div className={`grid gap-2 ${row.cols.length <= 3 ? 'md:grid-cols-3' : 'md:grid-cols-5'} grid-cols-2`}>
                {row.cols.map((col, ci) => (
                  <div key={ci} className={`bg-surface/50 border border-border/50 p-4 border-l-3 ${typeStyles[col.type] || ''} rounded-lg`}>
                    <div className="mono text-xs font-semibold text-text-primary mb-0.5">{col.label}</div>
                    <div className="text-[11px] text-text-muted">{col.sub}</div>
                  </div>
                ))}
              </div>
              {ri < flowRows.length - 1 && (
                <div className="flex items-center justify-center py-2">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + ri * 0.1 }}
                    className="flex items-center gap-1"
                  >
                    <div className="w-px h-4 bg-border/50" />
                    <div className="w-1.5 h-1.5 border-r border-border/50 border-b border-border/50 rotate-45 -mt-0.5" />
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {stacks.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="glass-card p-5"
            >
              <p className="mono text-[10px] text-text-muted tracking-wider uppercase mb-4">{s.title}</p>
              <div className="space-y-2">
                {s.items.map(item => (
                  <div key={item} className="text-sm text-text-secondary">{item}</div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
