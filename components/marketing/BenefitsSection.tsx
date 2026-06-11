'use client'

import { useInView } from '@/hooks/useInView'
import {
  UserPlus,
  PhoneMissed,
  Star,
  BarChart3,
  Bot,
  Zap,
} from 'lucide-react'

const benefits = [
  {
    icon: UserPlus,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    title: 'Instant Lead Response',
    description:
      "Potential patients expect a reply in under 5 minutes. ChiroAI responds 24/7 with a personalized message — before your competitor even sees the inquiry.",
    stat: '< 2 min response',
    statColor: 'text-blue-600 bg-blue-50',
  },
  {
    icon: PhoneMissed,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    title: 'Missed Call Recovery',
    description:
      'Every missed call is a patient looking for help. Our AI sends an instant follow-up text and keeps the conversation going until they\'re booked.',
    stat: '75% recovery rate',
    statColor: 'text-amber-600 bg-amber-50',
  },
  {
    icon: Star,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    border: 'border-yellow-100',
    title: 'Review Automation',
    description:
      'Automatically send review requests after every visit. ChiroAI knows the right message and timing to maximize your Google rating on autopilot.',
    stat: '4.9★ avg rating',
    statColor: 'text-yellow-600 bg-yellow-50',
  },
  {
    icon: BarChart3,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
    title: 'Daily Performance Reports',
    description:
      'Get a comprehensive clinic performance report before you see your first patient — revenue, conversion rates, missed opportunities, all in one place.',
    stat: 'Every morning at 6 AM',
    statColor: 'text-purple-600 bg-purple-50',
  },
  {
    icon: Bot,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    title: '24/7 AI Receptionist',
    description:
      'Patients schedule, ask questions, and get answers at 2 AM on a Sunday. Your AI receptionist never sleeps, never gets sick, and never misses a message.',
    stat: 'Always-on',
    statColor: 'text-emerald-600 bg-emerald-50',
  },
  {
    icon: Zap,
    color: 'text-rose-600',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    title: 'Zero-Effort Automation',
    description:
      'Connect in minutes, not months. ChiroAI plugs into your existing workflow and starts working immediately — no technical knowledge required.',
    stat: '5-min setup',
    statColor: 'text-rose-600 bg-rose-50',
  },
]

export default function BenefitsSection() {
  const { ref: titleRef, inView: titleInView } = useInView()

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          ref={titleRef}
          className="text-center max-w-3xl mx-auto mb-16"
          style={{
            opacity: titleInView ? 1 : 0,
            transform: titleInView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
          }}
        >
          <span className="inline-block text-sm font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-4">
            Everything Your Clinic Needs
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            The tools that fill your schedule —
            <span className="gradient-text-dark"> automatically</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            ChiroAI runs in the background so you and your team can focus on what matters: delivering exceptional patient care.
          </p>
        </div>

        {/* Benefits grid */}
        <BenefitsGrid />
      </div>
    </section>
  )
}

function BenefitsGrid() {
  const { ref, inView } = useInView(0.05)

  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {benefits.map((benefit, i) => {
        const Icon = benefit.icon
        return (
          <div
            key={benefit.title}
            className={`bg-white rounded-2xl border ${benefit.border} p-6 hover:shadow-card-hover transition-all duration-300 group cursor-default`}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(24px)',
              transition: `opacity 0.6s ease-out ${i * 80}ms, transform 0.6s ease-out ${i * 80}ms, box-shadow 0.2s ease`,
            }}
          >
            <div className={`w-11 h-11 ${benefit.bg} rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
              <Icon className={`w-5 h-5 ${benefit.color}`} />
            </div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">{benefit.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">{benefit.description}</p>
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${benefit.statColor}`}>
              {benefit.stat}
            </span>
          </div>
        )
      })}
    </div>
  )
}
