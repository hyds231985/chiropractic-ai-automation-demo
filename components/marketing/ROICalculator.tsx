'use client'

import { useState } from 'react'
import { useInView } from '@/hooks/useInView'
import Link from 'next/link'
import { ArrowRight, TrendingUp, DollarSign, Clock, Zap } from 'lucide-react'

function formatMoney(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`
  return `$${Math.round(n).toLocaleString()}`
}

export default function ROICalculator() {
  const [patients, setPatients] = useState(120)
  const [avgValue, setAvgValue] = useState(85)
  const [missedCalls, setMissedCalls] = useState(18)
  const [newLeads, setNewLeads] = useState(24)

  const { ref: titleRef, inView: titleInView } = useInView()
  const { ref: calcRef, inView: calcInView } = useInView(0.1)

  // Calculations
  const missedRevenue = Math.round(missedCalls * 0.4 * avgValue)
  const leadRevenue = Math.round(newLeads * 0.35 * avgValue)
  const monthlyAdded = missedRevenue + leadRevenue
  const annualAdded = monthlyAdded * 12
  const hoursSaved = Math.round((missedCalls + newLeads) * 0.25 * 10) / 10
  const SOFTWARE_COST = 297
  const roiPct = monthlyAdded > 0 ? Math.round(((monthlyAdded - SOFTWARE_COST) / SOFTWARE_COST) * 100) : 0

  const sliders = [
    {
      label: 'Monthly Patients',
      value: patients,
      min: 30,
      max: 400,
      step: 10,
      display: `${patients} patients`,
      set: setPatients,
    },
    {
      label: 'Avg. Appointment Value',
      value: avgValue,
      min: 50,
      max: 200,
      step: 5,
      display: `$${avgValue}`,
      set: setAvgValue,
    },
    {
      label: 'Missed Calls per Month',
      value: missedCalls,
      min: 5,
      max: 80,
      step: 1,
      display: `${missedCalls} calls`,
      set: setMissedCalls,
    },
    {
      label: 'New Leads per Month',
      value: newLeads,
      min: 5,
      max: 100,
      step: 1,
      display: `${newLeads} leads`,
      set: setNewLeads,
    },
  ]

  const results = [
    {
      icon: DollarSign,
      label: 'Monthly Revenue Added',
      value: formatMoney(monthlyAdded),
      sub: `$${Math.round(missedRevenue).toLocaleString()} recovered + $${Math.round(leadRevenue).toLocaleString()} from leads`,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      iconColor: 'text-emerald-600',
    },
    {
      icon: TrendingUp,
      label: 'Annual Revenue Added',
      value: formatMoney(annualAdded),
      sub: `${annualAdded >= 10000 ? 'Life-changing' : 'Meaningful'} impact on your practice`,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      iconColor: 'text-blue-600',
    },
    {
      icon: Zap,
      label: 'Monthly ROI',
      value: `${roiPct > 999 ? '1000+' : roiPct}%`,
      sub: `vs. ~$${SOFTWARE_COST}/mo software cost`,
      color: roiPct >= 200 ? 'text-purple-600' : 'text-gray-700',
      bg: roiPct >= 200 ? 'bg-purple-50' : 'bg-gray-50',
      border: roiPct >= 200 ? 'border-purple-200' : 'border-gray-200',
      iconColor: roiPct >= 200 ? 'text-purple-600' : 'text-gray-500',
    },
    {
      icon: Clock,
      label: 'Staff Hours Saved',
      value: `${hoursSaved} hrs`,
      sub: 'Per month, reinvested into patient care',
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      iconColor: 'text-amber-600',
    },
  ]

  return (
    <section id="roi-calculator" className="py-24 bg-slate-50">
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
          <span className="inline-block text-sm font-semibold text-purple-700 bg-purple-50 border border-purple-100 rounded-full px-4 py-1.5 mb-4">
            ROI Calculator
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            See the revenue you're
            <span className="gradient-text-dark"> leaving on the table</span>
          </h2>
          <p className="text-lg text-gray-500">
            Adjust the sliders to match your clinic and instantly see your potential.
          </p>
        </div>

        <div
          ref={calcRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
          style={{
            opacity: calcInView ? 1 : 0,
            transform: calcInView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.7s ease-out, transform 0.7s ease-out',
          }}
        >
          {/* Sliders */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-6 text-lg">Your Clinic Today</h3>
            <div className="space-y-7">
              {sliders.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-gray-700">{s.label}</label>
                    <span className="text-sm font-bold text-blue-600 tabular-nums bg-blue-50 px-3 py-0.5 rounded-full">
                      {s.display}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={s.value}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="w-full accent-blue-600"
                    style={{
                      background: `linear-gradient(to right, #2563eb ${((s.value - s.min) / (s.max - s.min)) * 100}%, #e2e8f0 ${((s.value - s.min) / (s.max - s.min)) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>{s.min}</span>
                    <span>{s.max}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <p className="text-xs text-blue-700 font-medium">
                💡 <strong>How we calculate:</strong> Based on industry averages — 40% missed call recovery rate and 35% lead conversion rate with instant AI follow-up.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4">
            {results.map((r, i) => {
              const Icon = r.icon
              return (
                <div
                  key={r.label}
                  className={`bg-white rounded-2xl border ${r.border} p-5 flex items-center gap-4 transition-all duration-200`}
                  style={{
                    opacity: calcInView ? 1 : 0,
                    transform: calcInView ? 'translateX(0)' : 'translateX(24px)',
                    transition: `opacity 0.5s ease-out ${i * 80}ms, transform 0.5s ease-out ${i * 80}ms`,
                  }}
                >
                  <div className={`w-12 h-12 ${r.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${r.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-500 mb-0.5">{r.label}</p>
                    <p className={`text-2xl font-bold tabular-nums ${r.color} leading-tight`}>
                      {r.value}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 truncate">{r.sub}</p>
                  </div>
                </div>
              )
            })}

            <Link href="/dashboard">
              <button className="w-full mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-4 rounded-2xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg active:scale-95">
                Start Capturing This Revenue
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
