'use client'

import { useInView } from '@/hooks/useInView'

const stats = [
  { value: '500+', label: 'Clinics Using ChiroAI', suffix: '' },
  { value: '$2,400', label: 'Avg. Monthly Revenue Added', suffix: '/mo' },
  { value: '4.9★', label: 'Average Google Rating', suffix: '' },
  { value: '<2 min', label: 'AI Response Time', suffix: '' },
]

export default function StatsBar() {
  const { ref, inView } = useInView()

  return (
    <section
      ref={ref}
      className="bg-white border-y border-gray-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 0.6s ease-out ${i * 100}ms, transform 0.6s ease-out ${i * 100}ms`,
              }}
            >
              <div className="text-3xl font-bold text-gray-900 tabular-nums tracking-tight">
                {stat.value}
                <span className="text-blue-600">{stat.suffix}</span>
              </div>
              <div className="text-sm text-gray-500 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
