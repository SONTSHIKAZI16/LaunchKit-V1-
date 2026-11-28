'use client'

import { LayoutDashboard, Layers3, Rocket } from 'lucide-react'

type DashboardView = 'overview' | 'launches' | 'templates'

type DashboardSidebarProps = {
  view: DashboardView
  onViewChange: (view: DashboardView) => void
  mobile?: boolean
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'launches', label: 'My launches', icon: Rocket },
  { id: 'templates', label: 'Templates', icon: Layers3 },
] as const

export function DashboardSidebar({ view, onViewChange, mobile = false }: DashboardSidebarProps) {
  return (
    <nav aria-label="Workspace" className={mobile ? 'mobile-nav' : 'sidebar-nav'}>
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          aria-current={view === id ? 'page' : undefined}
          key={id}
          onClick={() => onViewChange(id)}
          type="button"
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}
