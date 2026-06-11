'use client'

import Link from 'next/link'
import { useInView } from '@/hooks/useInView'
import { ArrowRight, LayoutDashboard, UserPlus, PhoneMissed, Bot } from 'lucide-react'

const demoItems = [
  { icon: LayoutDashboard, label: 'View live KPI dashboard' },
  { icon: UserPlus, label: 'Submit a lead — see AI respond' },
  { icon: PhoneMissed, label: 'Simulate a missed call recovery' },
  { icon: Bot, label: 'Chat with AI receptionist' },
]

export default function FinalCTASection() {
  const { ref, inView } = useInView(0.1)

  return (
    <section className="py-24 bg-cta-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #93c5fd 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#93c5fd 1px, transparent 1px), linear-gradient(to right, #93c5fd 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          ref={ref}
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm text-blue-200 font-medium mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Live Demo — No Login Required
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
            See exactly what your clinic
            <br />
            <span className="gradient-text">could look like</span>
          </h2>

          <p className="text-lg text-blue-200/80 mb-10 max-w-xl mx-auto leading-relaxed">
            Explore the full demo in 5 minutes. No signup, no credit card, no sales call. Just a live look at what ChiroAI does for your practice.
          </p>

          {/* Demo preview items */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 max-w-2xl mx-auto">
            {demoItems.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-3 text-center"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translateY(0)' : 'translateY(12px)',
                    transition: `opacity 0.5s ease-out ${200 + i * 80}ms, transform 0.5s ease-out ${200 + i * 80}ms`,
                  }}
                >
                  <Icon className="w-5 h-5 text-blue-300 mx-auto mb-1.5" />
                  <p className="text-[11px] text-blue-200/80 leading-snug">{item.label}</p>
                </div>
              )
            })}
          </div>

          {/* CTA button */}
          <Link href="/dashboard">
            <button className="group inline-flex items-center gap-3 bg-white text-blue-700 hover:bg-blue-50 px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-200 shadow-xl hover:shadow-2xl active:scale-95">
              Launch the Live Demo
              <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </Link>

          <p className="mt-4 text-sm text-blue-300/60">
            Free to explore · No account needed · Everything runs locally
          </p>
        </div>
      </div>
    </section>
  )
}
