'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, LogOut, Plus, Sparkles } from 'lucide-react'
import { Brand } from '@/components/brand'
import { CreateLaunchDialog } from '@/components/create-launch-dialog'
import { DashboardSidebar } from '@/components/dashboard-sidebar'
import { LaunchOverview } from '@/components/launch-overview'
import { TemplateCards } from '@/components/template-cards'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import type { LaunchData } from '@/lib/launch-data'
import { launchTemplates, type LaunchTemplateId } from '@/lib/launch-templates'

type DashboardView = 'overview' | 'launches' | 'templates'

type LaunchDashboardProps = {
  launches: LaunchData[]
  userName: string
  userEmail: string
}

function getViewCopy(view: DashboardView, firstName: string) {
  const copy = {
    overview: {
      label: 'Overview',
      title: firstName ? `Good to see you, ${firstName}` : 'Good to see you',
      description: 'See where your launches stand and what needs attention next.',
    },
    launches: {
      label: 'My launches',
      title: 'My launches',
      description: 'Pick a launch to review its checklist, date, and progress.',
    },
    templates: {
      label: 'Templates',
      title: 'Start from a template',
      description: 'Choose a proven checklist, then make it your own.',
    },
  } satisfies Record<DashboardView, { label: string; title: string; description: string }>

  return copy[view]
}

function getInitials(value: string) {
  const initials = value
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  return initials || 'LK'
}

export function LaunchDashboard({ launches, userName, userEmail }: LaunchDashboardProps) {
  const router = useRouter()
  const [view, setView] = useState<DashboardView>('overview')
  const [selectedLaunchId, setSelectedLaunchId] = useState<number | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [templateId, setTemplateId] = useState<LaunchTemplateId>(launchTemplates[0].id)
  const [signingOut, startSignOut] = useTransition()

  const displayName = userName.trim() || userEmail
  const firstName = displayName.split(' ')[0] ?? ''
  const activeLaunch = launches.find((launch) => launch.id === selectedLaunchId) ?? launches[0] ?? null
  const copy = getViewCopy(view, firstName)

  function openCreateDialog(nextTemplateId: LaunchTemplateId = templateId) {
    setTemplateId(nextTemplateId)
    setDialogOpen(true)
  }

  function handleCreated(launchId: number) {
    setSelectedLaunchId(launchId)
    setView('launches')
  }

  function handleSignOut() {
    startSignOut(async () => {
      await authClient.signOut()
      router.replace('/')
      router.refresh()
    })
  }

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Brand />
        <div className="sidebar-workspace">
          <span aria-hidden="true" className="workspace-avatar">ML</span>
          <div className="workspace-details">
            <strong>Mthiya LaunchKit</strong>
            <span>Personal launch plans</span>
          </div>
        </div>
        <p className="sidebar-section-label">Navigate</p>
        <DashboardSidebar onViewChange={setView} view={view} />
        <div className="sidebar-spacer" />
        <div className="sidebar-tip">
          <Sparkles aria-hidden="true" />
          <strong>Stay focused</strong>
          <p>Finish one milestone before opening the next. Momentum builds quickly.</p>
        </div>
        <div className="sidebar-account">
          <span aria-hidden="true" className="user-avatar">{getInitials(displayName)}</span>
          <div className="user-details">
            <strong>{displayName}</strong>
            <span>{userEmail}</span>
          </div>
          <button aria-label="Sign out" disabled={signingOut} onClick={handleSignOut} type="button">
            <LogOut aria-hidden="true" />
          </button>
        </div>
      </aside>

      <div className="dashboard-main">
        <div className="mobile-brand-row">
          <Brand />
          <div className="mobile-account">
            <span aria-hidden="true" className="user-avatar">{getInitials(displayName)}</span>
            <button aria-label="Sign out" disabled={signingOut} onClick={handleSignOut} type="button">
              <LogOut aria-hidden="true" />
            </button>
          </div>
        </div>
        <DashboardSidebar mobile onViewChange={setView} view={view} />

        <header className="dashboard-topbar">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <span>Mthiya LaunchKit</span>
            <ChevronRight aria-hidden="true" />
            <strong>{copy.label}</strong>
          </nav>
        </header>

        <main className="dashboard-content">
          <div className="page-heading">
            <div>
              <span className="panel-label">{copy.label}</span>
              <h1>{copy.title}</h1>
              <p>{copy.description}</p>
            </div>
            <div className="heading-actions">
              <Button className="action-button" onClick={() => openCreateDialog()} type="button">
                <Plus aria-hidden="true" data-icon="inline-start" />
                New launch
              </Button>
            </div>
          </div>

          {view === 'templates' ? (
            <TemplateCards onChoose={(nextTemplateId) => openCreateDialog(nextTemplateId)} />
          ) : (
            <LaunchOverview
              activeLaunch={activeLaunch}
              launches={launches}
              mode={view}
              onChooseTemplate={(nextTemplateId) => openCreateDialog(nextTemplateId)}
              onCreateLaunch={() => openCreateDialog()}
              onSelectLaunch={setSelectedLaunchId}
            />
          )}
        </main>
      </div>

      <CreateLaunchDialog
        key={`${templateId}-${dialogOpen}`}
        onCreated={handleCreated}
        onOpenChange={setDialogOpen}
        open={dialogOpen}
        templateId={templateId}
      />
    </div>
  )
}
