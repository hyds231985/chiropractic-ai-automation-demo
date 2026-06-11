'use client'

import Link from 'next/link'
import { ArrowRight, Play, TrendingUp, Star, PhoneMissed, UserPlus } from 'lucide-react'

function DashboardMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Floating notification cards */}
      <div className="absolute -top-4 -left-6 z-10 animate-float hidden lg:block">
        <div className="glass-white rounded-xl shadow-float border border-green-100 px-3.5 py-2.5 flex items-center gap-2.5 min-w-[200px]">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
            <UserPlus className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-900">New Lead Captured!</p>
            <p className="text-[11px] text-gray-500">Sarah J. · neck pain · AI responded</p>
          </div>
          <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5 ml-1">
            Now
          </span>
        </div>
      </div>

      <div className="absolute -bottom-4 -right-6 z-10 animate-float-delay hidden lg:block">
        <div className="glass-white rounded-xl shadow-float border border-amber-100 px-3.5 py-2.5 flex items-center gap-2.5 min-w-[200px]">
          <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-900">5★ Review Received!</p>
            <p className="text-[11px] text-gray-500">"Amazing results, highly recommend!"</p>
          </div>
          <span className="text-[10px] font-medium text-amber-600 bg-amber-50 rounded-full px-2 py-0.5 ml-1">
            2m ago
          </span>
        </div>
      </div>

      {/* Browser window mockup */}
      <div className="rounded-2xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.4)] border border-white/10">
        {/* Browser chrome */}
        <div className="bg-gray-800 px-4 py-2.5 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          </div>
          <div className="flex-1 bg-gray-700 rounded-md text-[11px] text-gray-400 px-3 py-1 text-center font-mono">
            chiroai.app/dashboard
          </div>
        </div>

        {/* App chrome */}
        <div className="flex bg-slate-900" style={{ minHeight: '260px' }}>
          {/* Mini sidebar */}
          <div className="w-12 bg-blue-950 flex flex-col items-center py-3 gap-3 flex-shrink-0">
            <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
              <TrendingUp className="w-3.5 h-3.5 text-white" />
            </div>
            {[UserPlus, PhoneMissed, Star].map((Icon, i) => (
              <div key={i} className="w-7 h-7 bg-blue-900/50 rounded-md flex items-center justify-center">
                <Icon className="w-3.5 h-3.5 text-blue-400" />
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 bg-slate-50 p-3 space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-700">Dashboard</p>
              <div className="flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
                AI Active
              </div>
            </div>

            {/* KPI row */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { label: 'Leads', value: '24', color: 'text-blue-600', trend: '+18%' },
                { label: 'Booked', value: '18', color: 'text-emerald-600', trend: '+12%' },
                { label: 'Missed', value: '7', color: 'text-amber-600', trend: '↓3' },
                { label: 'Reviews', value: '12', color: 'text-purple-600', trend: '+25%' },
              ].map((k) => (
                <div key={k.label} className="bg-white rounded-lg p-2 shadow-sm">
                  <p className="text-[9px] text-gray-400">{k.label}</p>
                  <p className={`text-base font-bold ${k.color}`}>{k.value}</p>
                  <p className="text-[9px] text-emerald-500">{k.trend}</p>
                </div>
              ))}
            </div>

            {/* Activity feed */}
            <div className="bg-white rounded-lg p-2.5 shadow-sm space-y-1.5">
              <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Live AI Activity
              </p>
              {[
                { dot: 'bg-blue-500', text: 'AI responded to Sarah J. (neck pain)', time: '2m' },
                { dot: 'bg-amber-500', text: 'Auto-SMS sent · (555) 847-2291', time: '14m' },
                { dot: 'bg-emerald-500', text: '⭐ 5-star review from Michael T.', time: '1h' },
              ].map((a, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${a.dot} flex-shrink-0`} />
                  <p className="text-[10px] text-gray-600 flex-1 truncate">{a.text}</p>
                  <span className="text-[9px] text-gray-400 flex-shrink-0">{a.time}</span>
                </div>
              ))}
            </div>

            {/* Revenue bar */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg p-2.5 flex items-center justify-between">
              <div>
                <p className="text-[9px] text-blue-200">Today's Revenue</p>
                <p className="text-base font-bold text-white">$2,620</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-blue-200">AI ROI Today</p>
                <p className="text-sm font-bold text-emerald-300">+$900</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 hero-bg">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20 animate-gradient-orb"
        style={{ background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)', filter: 'blur(60px)' }}
      />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-15 animate-gradient-orb-delay"
        style={{ background: 'radial-gradient(circle, #818cf8 0%, transparent 70%)', filter: 'blur(80px)' }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(#60a5fa 1px, transparent 1px), linear-gradient(to right, #60a5fa 1px, transparent 1px)', backgroundSize: '64px 64px' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm text-blue-200 font-medium mb-6">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              AI-Powered Chiropractic Automation
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white mb-6">
              Turn Every
              <span className="block mt-1">
                <span className="gradient-text">Missed Call</span> Into
              </span>
              a Booked Patient
            </h1>

            {/* Subtext */}
            <p className="text-lg text-blue-200/80 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              ChiroAI captures leads, follows up missed calls, automates reviews, and sends daily performance reports — all running 24/7 while you focus on your patients.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-10">
              <Link href="/dashboard">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-200 shadow-xl hover:shadow-2xl active:scale-95">
                  Launch Live Demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <a href="#how-it-works" onClick={(e) => { e.preventDefault(); document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 px-7 py-3.5 rounded-xl font-semibold text-base transition-all duration-200 backdrop-blur-sm">
                  <Play className="w-4 h-4 fill-white" />
                  See How It Works
                </button>
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-blue-300/70">
              {[
                '✓ No credit card required',
                '✓ 5-minute setup',
                '✓ Works with any PMS',
              ].map((t) => (
                <span key={t} className="font-medium">{t}</span>
              ))}
            </div>
          </div>

          {/* Right column — dashboard mockup */}
          <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
            <DashboardMockup />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs text-blue-300 font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border-2 border-blue-400/50 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-blue-400 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
