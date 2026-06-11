'use client'

import { useInView } from '@/hooks/useInView'
import { Settings, Bot, TrendingUp } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Settings,
    color: 'from-blue-500 to-blue-600',
    glow: 'shadow-blue-200',
    title: 'Connect in 5 Minutes',
    description:
      'Link your phone number and website form. No complex integrations, no technical setup. ChiroAI starts listening for leads and missed calls immediately.',
    detail: 'Works with any phone system or website contact form',
  },
  {
    number: '02',
    icon: Bot,
    color: 'from-purple-500 to-blue-600',
    glow: 'shadow-purple-200',
    title: 'AI Handles Communication 24/7',
    description:
      'Every new lead gets an instant, personalized response. Every missed call gets a follow-up text. Every patient visit triggers a review request. All automatic.',
    detail: 'Average AI response time: under 2 minutes',
  },
  {
    number: '03',
    icon: TrendingUp,
    color: 'from-emerald-500 to-blue-500',
    glow: 'shadow-emerald-200',
    title: 'Watch Your Revenue Grow',
    description:
      'Get your daily performance report each morning. Track recovered revenue, booked appointments, and new reviews. See your ROI in black and white.',
    detail: 'Average clinic adds $2,400+/month in 90 days',
  },
]

export default function HowItWorksSection() {
  const { ref: titleRef, inView: titleInView } = useInView()

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={titleRef}
          className="text-center max-w-2xl mx-auto mb-16"
          style={{
            opacity: titleInView ? 1 : 0,
            transform: titleInView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
          }}
        >
          <span className="inline-block text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-full px-4 py-1.5 mb-4">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Up and running in minutes,
            <span className="gradient-text-dark"> generating revenue in days</span>
          </h2>
          <p className="text-lg text-gray-500">
            No IT department. No lengthy onboarding. Just results.
          </p>
        </div>

        {/* Steps */}
        <StepsGrid />
      </div>
    </section>
  )
}

function StepsGrid() {
  const { ref, inView } = useInView(0.05)

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
      {/* Connector line (desktop only) */}
      <div className="hidden lg:block absolute top-14 left-[33%] right-[33%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-emerald-200 z-0" />

      {steps.map((step, i) => {
        const Icon = step.icon
        return (
          <div
            key={step.number}
            className="relative z-10 text-center"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(24px)',
              transition: `opacity 0.6s ease-out ${i * 150}ms, transform 0.6s ease-out ${i * 150}ms`,
            }}
          >
            {/* Icon circle */}
            <div className="flex justify-center mb-6">
              <div className={`relative w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg ${step.glow} shadow-lg`}>
                <Icon className="w-7 h-7 text-white" />
                <span className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center text-[10px] font-black text-gray-500">
                  {i + 1}
                </span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
            <p className="text-gray-500 leading-relaxed mb-4">{step.description}</p>
            <div className="inline-block bg-gray-50 border border-gray-100 rounded-xl px-4 py-2">
              <p className="text-xs font-medium text-gray-500">{step.detail}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
