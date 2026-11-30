import { ArrowRight, CalendarDays, CheckCircle2, Plus, Rocket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LaunchDetailPanel } from '@/components/launch-detail-panel'
import { TemplateCards } from '@/components/template-cards'
import type { LaunchData } from '@/lib/launch-data'
import type { LaunchTemplateId } from '@/lib/launch-templates'
import { completionPercentage, formatLaunchDate, summarizeLaunches } from '@/lib/launch-utils'

type LaunchOverviewProps = {
  mode: 'overview' | 'launches'
  launches: LaunchData[]
  activeLaunch: LaunchData | null
  onSelectLaunch: (launchId: number) => void
  onCreateLaunch: () => void
  onChooseTemplate: (templateId: LaunchTemplateId) => void
}

export function LaunchOverview({
  mode,
  launches,
  activeLaunch,
  onSelectLaunch,
  onCreateLaunch,
  onChooseTemplate,
}: LaunchOverviewProps) {
  if (launches.length === 0) {
    return (
      <div className="panel-stack">
        <section aria-labelledby="empty-launches-title" className="empty-state">
          <span aria-hidden="true" className="empty-state-icon"><Rocket /></span>
          <h2 id="empty-launches-title">Your first launch starts with one plan</h2>
          <p>Create a launch, choose a checklist, and Mthiya LaunchKit keeps every next step in one calm place.</p>
          <Button className="action-button" onClick={onCreateLaunch} type="button">
            <Plus aria-hidden="true" data-icon="inline-start" />
            Create a launch
          </Button>
        </section>
        <TemplateCards compact onChoose={onChooseTemplate} />
      </div>
    )
  }

  return (
    <>
      {mode === 'overview' && <LaunchStats launches={launches} />}
      <div className="dashboard-grid">
        <div className="dashboard-column">
          {activeLaunch && <LaunchDetailPanel launch={activeLaunch} />}
        </div>
        <div className="panel-stack">
          {mode === 'overview' && (
            <section aria-labelledby="quick-start-title" className="panel">
              <div className="panel-heading">
                <div>
                  <span className="panel-label">Quick start</span>
                  <h2 id="quick-start-title">Start another launch</h2>
                </div>
              </div>
              <TemplateCards compact onChoose={onChooseTemplate} />
            </section>
          )}
          <LaunchList activeLaunchId={activeLaunch?.id ?? null} launches={launches} onSelectLaunch={onSelectLaunch} />
        </div>
      </div>
    </>
  )
}

function LaunchStats({ launches }: { launches: LaunchData[] }) {
  const summary = summarizeLaunches(launches)
  const stats = [
    { label: 'Launches', value: String(summary.launchCount), detail: 'Plans in progress', icon: Rocket },
    { label: 'Tasks complete', value: `${summary.completionPercent}%`, detail: `${summary.completedTasks} of ${summary.totalTasks} done`, icon: CheckCircle2 },
    {
      label: 'Next launch',
      value: summary.nextLaunch ? `${summary.nextLaunch.days}d` : 'None set',
      detail: summary.nextLaunch?.name ?? 'Add a target date',
      icon: CalendarDays,
    },
  ]

  return (
    <section aria-label="Launch summary" className="stat-grid">
      {stats.map(({ label, value, detail, icon: Icon }) => (
        <article className="stat-card" key={label}>
          <span aria-hidden="true" className="stat-icon"><Icon /></span>
          <div className="stat-copy">
            <span className="stat-label">{label}</span>
            <span className="stat-value">{value}</span>
            <span className="stat-detail">{detail}</span>
          </div>
        </article>
      ))}
    </section>
  )
}

function LaunchList({
  launches,
  activeLaunchId,
  onSelectLaunch,
}: {
  launches: LaunchData[]
  activeLaunchId: number | null
  onSelectLaunch: (launchId: number) => void
}) {
  return (
    <section aria-labelledby="launch-list-title" className="panel">
      <div className="panel-heading">
        <div>
          <span className="panel-label">Portfolio</span>
          <h2 id="launch-list-title">Your launches</h2>
        </div>
      </div>
      <div className="launch-list">
        {launches.map((launch) => {
          const completed = launch.tasks.filter((task) => task.completed).length
          const percent = completionPercentage(completed, launch.tasks.length)

          return (
            <button
              aria-pressed={launch.id === activeLaunchId}
              className="launch-card"
              key={launch.id}
              onClick={() => onSelectLaunch(launch.id)}
              type="button"
            >
              <span className="launch-card-top">
                <span className="launch-card-title">{launch.name}</span>
                <span className="status-pill">{percent}%</span>
              </span>
              {launch.description && <span className="launch-card-description">{launch.description}</span>}
              <span aria-hidden="true" className="progress-track"><span style={{ width: `${percent}%` }} /></span>
              <span className="launch-card-bottom">
                <span>{completed} of {launch.tasks.length} done</span>
                <span className="launch-card-date">
                  {formatLaunchDate(launch.launchDate)}
                  <ArrowRight aria-hidden="true" />
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
