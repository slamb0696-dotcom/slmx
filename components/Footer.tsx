import Link from 'next/link'
import { Github, Twitter, MessageSquare, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <div className="absolute -right-1 -bottom-1 w-3 h-3 rounded-full bg-accent" />
              </div>
              <span className="text-xl font-bold">SL<span className="text-accent">MX</span></span>
            </div>
            <p className="text-text-secondary text-sm max-w-xs leading-relaxed mb-6">
              Master Medicine. Exponentially. The AI-powered USMLE performance system for the next generation of doctors.
            </p>
            <div className="flex gap-3">
              {[Twitter, Github, MessageSquare, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl border border-border/50 flex items-center justify-center text-text-muted hover:text-text-primary hover:border-primary/30 hover:bg-primary/5 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Dashboard', 'API'] },
            { title: 'Resources', links: ['Documentation', 'Architecture', 'Changelog', 'Status'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
          ].map(section => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-text-primary mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map(link => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">{link}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-muted">2026 SLMX. Built for the future of medical education.</p>
          <div className="flex gap-6 text-xs text-text-muted">
            <a href="#" className="hover:text-text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-text-primary transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
