import {
  UserPlus,
  CalendarCheck,
  PhoneMissed,
  Star,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Bot,
  Zap,
  Clock,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

const kpis = [
  {
    label: 'New Leads',
    value: '24',
    change: '+18%',
    up: true,
    icon: UserPlus,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    label: 'Appointments Booked',
    value: '18',
    change: '+12%',
    up: true,
    icon: CalendarCheck,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    label: 'Missed Calls',
    value: '7',
    change: '-3 from yesterday',
    up: false,
    icon: PhoneMissed,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
  },
  {
    label: 'Reviews Requested',
    value: '12',
    change: '+25%',
    up: true,
    icon: Star,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
  },
]

const recentActivity = [
  { time: '2 min ago', text: 'AI responded to new lead — Sarah Johnson (neck pain)', type: 'lead' },
  { time: '14 min ago', text: 'Missed call auto-SMS sent to (555) 847-2291', type: 'call' },
  { time: '31 min ago', text: 'Review request sent to Michael Torres', type: 'review' },
  { time: '1 hr ago', text: 'New patient lead: James Park — lower back pain (HIGH priority)', type: 'lead' },
  { time: '1 hr ago', text: 'Appointment booked via AI follow-up — Emily Chen', type: 'booking' },
  { time: '2 hr ago', text: 'Review request sent to David Williams — 5★ review received!', type: 'review' },
  { time: '3 hr ago', text: 'Missed call recovered → appointment booked (555) 621-4490', type: 'call' },
]

const activityColors: Record<string, string> = {
  lead: 'bg-blue-500',
  call: 'bg-amber-500',
  review: 'bg-purple-500',
  booking: 'bg-emerald-500',
}

const quickActions = [
  { label: 'Submit New Lead', href: '/lead-intake', icon: UserPlus, color: 'bg-blue-600 hover:bg-blue-700' },
  { label: 'Simulate Missed Call', href: '/missed-call', icon: PhoneMissed, color: 'bg-amber-500 hover:bg-amber-600' },
  { label: 'Send Review Request', href: '/review-request', icon: Star, color: 'bg-purple-600 hover:bg-purple-700' },
  { label: 'Talk to AI Receptionist', href: '/receptionist', icon: Bot, color: 'bg-emerald-600 hover:bg-emerald-700' },
]

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            Thursday, June 12, 2026 — Good morning, Dr. Smith 👋
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          AI Automation Active
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Card
              key={kpi.label}
              className={`border ${kpi.border} hover:shadow-md transition-shadow duration-200`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{kpi.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                    <div
                      className={`flex items-center gap-1 mt-2 text-xs font-medium ${
                        kpi.up ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {kpi.up ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      {kpi.change}
                    </div>
                  </div>
                  <div className={`${kpi.bg} p-3 rounded-xl`}>
                    <Icon className={`w-6 h-6 ${kpi.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-500" />
              Live Automation Feed
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3 group">
                <div
                  className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${activityColors[item.type]}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 mt-0.5">{item.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Automation Stats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-500" />
              Today at a Glance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: 'AI Response Rate', value: '100%', bar: 100, color: 'bg-blue-500' },
              { label: 'Lead Conversion', value: '62.5%', bar: 62, color: 'bg-emerald-500' },
              { label: 'Missed Call Recovery', value: '75%', bar: 75, color: 'bg-amber-500' },
              { label: 'Review Response Rate', value: '40%', bar: 40, color: 'bg-purple-500' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{stat.label}</span>
                  <span className="font-semibold text-gray-900">{stat.value}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`${stat.color} h-2 rounded-full transition-all duration-700`}
                    style={{ width: `${stat.bar}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="pt-2 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">$2,620</p>
                <p className="text-xs text-gray-500">Estimated today's revenue</p>
                <p className="text-xs text-emerald-600 font-medium mt-0.5">↑ 14.9% vs yesterday</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.href}
                href={action.href}
                className={`${action.color} text-white rounded-xl p-4 flex items-center gap-3 text-sm font-medium transition-all duration-200 hover:shadow-md active:scale-95 group`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{action.label}</span>
                <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
