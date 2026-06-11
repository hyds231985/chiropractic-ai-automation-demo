'use client'

import { useInView } from '@/hooks/useInView'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    quote:
      "We were losing 8–10 calls a week with no way to follow up. ChiroAI changed everything. In the first month we recovered 12 appointments — over $1,000 we would have completely missed. Now it just runs in the background and I don't have to think about it.",
    name: 'Dr. Sarah Mitchell, D.C.',
    practice: 'Align Chiropractic · Phoenix, AZ',
    initials: 'SM',
    metric: '+$1,020 first month',
    metricColor: 'text-emerald-700 bg-emerald-50',
    color: 'from-blue-600 to-blue-700',
    stars: 5,
  },
  {
    quote:
      "Our Google rating went from 3.8 to 4.9 in 90 days. Patients actually ask 'how do you have so many reviews?' The review automation is quietly one of the most valuable features. The AI receptionist handles evening and weekend inquiries we used to completely miss.",
    name: 'Dr. Marcus Chen, D.C.',
    practice: 'Peak Performance Chiro · Chicago, IL',
    initials: 'MC',
    metric: '3.8 → 4.9 in 90 days',
    metricColor: 'text-amber-700 bg-amber-50',
    color: 'from-purple-600 to-blue-600',
    stars: 5,
  },
  {
    quote:
      "I was skeptical about AI. But the ROI is undeniable — we tracked over $18,000 in additional revenue in the first 90 days. My front desk loves it because it handles routine stuff so they can focus on patients. Genuinely wish I had this 5 years ago.",
    name: 'Dr. Jennifer Rodriguez, D.C.',
    practice: 'Vitality Spine & Wellness · Austin, TX',
    initials: 'JR',
    metric: '+$18,000 in 90 days',
    metricColor: 'text-blue-700 bg-blue-50',
    color: 'from-emerald-600 to-blue-600',
    stars: 5,
  },
]

export default function TestimonialsSection() {
  const { ref: titleRef, inView: titleInView } = useInView()

  return (
    <section id="testimonials" className="py-24 bg-white">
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
          <span className="inline-block text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-100 rounded-full px-4 py-1.5 mb-4">
            Real Results from Real Clinics
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Chiropractors who stopped
            <span className="gradient-text-dark"> leaving money behind</span>
          </h2>
          <p className="text-lg text-gray-500">
            Over 500 clinics have used ChiroAI to recover lost revenue and grow their practices.
          </p>
        </div>

        <TestimonialsGrid />

        {/* Social proof bar */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-500">
            <div className="flex -space-x-2">
              {['DS', 'MK', 'RJ', 'AL', 'TW'].map((init) => (
                <div
                  key={init}
                  className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white"
                >
                  {init}
                </div>
              ))}
            </div>
            <span>Join <strong className="text-gray-700">500+ chiropractors</strong> growing with ChiroAI</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialsGrid() {
  const { ref, inView } = useInView(0.05)

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {testimonials.map((t, i) => (
        <div
          key={t.name}
          className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-card-hover transition-all duration-300 flex flex-col"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: `opacity 0.6s ease-out ${i * 120}ms, transform 0.6s ease-out ${i * 120}ms`,
          }}
        >
          {/* Quote icon */}
          <Quote className="w-8 h-8 text-blue-100 mb-4" />

          {/* Stars */}
          <div className="flex gap-1 mb-4">
            {Array.from({ length: t.stars }).map((_, s) => (
              <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
          </div>

          {/* Quote text */}
          <p className="text-gray-600 leading-relaxed text-sm flex-1 mb-6">
            &ldquo;{t.quote}&rdquo;
          </p>

          {/* Metric callout */}
          <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${t.metricColor} mb-5 self-start`}>
            <Star className="w-3 h-3" />
            {t.metric}
          </div>

          {/* Author */}
          <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
              {t.initials}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{t.name}</p>
              <p className="text-xs text-gray-400">{t.practice}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
