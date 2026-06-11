'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  UserPlus,
  PhoneMissed,
  Star,
  BarChart3,
  Bot,
  X,
  Activity,
  ArrowLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/lead-intake', label: 'Lead Intake', icon: UserPlus },
  { href: '/missed-call', label: 'Missed Calls', icon: PhoneMissed },
  { href: '/review-request', label: 'Review Requests', icon: Star },
  { href: '/daily-report', label: 'Daily Report', icon: BarChart3 },
  { href: '/receptionist', label: 'AI Receptionist', icon: Bot },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-30 h-full w-64 flex flex-col transition-transform duration-300 ease-in-out',
          'bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900',
          'md:relative md:translate-x-0 md:z-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <Link href="/" className="flex items-center gap-3 group" onClick={onClose}>
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow group-hover:bg-blue-400 transition-colors">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm text-white leading-tight">ChiroAI</p>
              <p className="text-blue-400 text-[10px]">Automation Suite</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="md:hidden text-white/40 hover:text-white transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-blue-500/70 uppercase tracking-widest px-3 mb-3">
            Demo Modules
          </p>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative',
                  isActive
                    ? 'bg-blue-600/90 text-white shadow-lg shadow-blue-500/20'
                    : 'text-blue-200/70 hover:bg-white/8 hover:text-white'
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-blue-300 rounded-full" />
                )}
                <Icon
                  className={cn(
                    'w-4 h-4 flex-shrink-0 transition-transform duration-200',
                    !isActive && 'group-hover:scale-110'
                  )}
                />
                {item.label}
                {item.href === '/receptionist' && (
                  <span className="ml-auto text-[9px] bg-emerald-500 text-white px-1.5 py-0.5 rounded-full font-bold tracking-wide">
                    LIVE
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-white/10 space-y-3">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-200 transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Homepage
          </Link>
          <div className="flex items-center gap-2 text-xs text-emerald-400/80">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            All systems operational
          </div>
          <p className="text-blue-600/50 text-[10px]">Demo v1.0 · Interview Edition</p>
        </div>
      </aside>
    </>
  )
}
