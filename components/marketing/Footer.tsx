import Link from 'next/link'
import { Activity } from 'lucide-react'

const demoLinks = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Lead Intake', href: '/lead-intake' },
  { label: 'Missed Calls', href: '/missed-call' },
  { label: 'Review Requests', href: '/review-request' },
  { label: 'Daily Report', href: '/daily-report' },
  { label: 'AI Receptionist', href: '/receptionist' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">ChiroAI</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              The AI automation suite built for chiropractic clinics. Capture leads, recover missed calls, automate reviews.
            </p>
          </div>

          {/* Demo links */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
              Live Demo Modules
            </h3>
            <ul className="space-y-2">
              {demoLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
              Demo Information
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>✓ All data is mock / demo only</li>
              <li>✓ No real patients or clinics</li>
              <li>✓ No external API calls</li>
              <li>✓ Runs 100% locally</li>
            </ul>
            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400/80">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              All systems operational
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © 2026 ChiroAI · Built for interview demo purposes
          </p>
          <p className="text-xs text-slate-600">
            Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui
          </p>
        </div>
      </div>
    </footer>
  )
}
