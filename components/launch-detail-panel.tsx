import { CalendarDays, Clock3 } from 'lucide-react'
import { LaunchTaskList } from '@/components/launch-task-list'
import type { LaunchData } from '@/lib/launch-data'
import { daysUntilLaunch, formatLaunchDate } from '@/lib/launch-utils'

function describeCountdown(days: number) {
  if (days < 0) return 'Launch date has passed'
  if (days === 0) return 'Launches today'
  return `${days} ${days === 1 ? 'day' : 'days'} to go`
}

export function LaunchDetailPanel({ launch }: { launch: LaunchData }) {
  const days = daysUntilLaunch(launch.launchDate)
  const statusLabel = launch.status.charAt(0).toUpperCase() + launch.status.slice(1)

  return (
    <section aria-labelledby="launch-detail-title" className="panel">
      <div className="panel-heading">
        <div>
          <span className="panel-label">Current launch</span>
          <h2 id="launch-detail-title">{launch.name}</h2>
          {launch.description && <p>{launch.description}</p>}
        </div>
        <span className="status-pill">{statusLabel}</span>
      </div>

      <div className="launch-meta-row">
        <span>
          <CalendarDays aria-hidden="true" />
          {formatLaunchDate(launch.launchDate)}
        </span>
        {days !== null && (
          <span>
            <Clock3 aria-hidden="true" />
            {describeCountdown(days)}
          </span>
        )}
      </div>

      <LaunchTaskList launchId={launch.id} tasks={launch.tasks} />
    </section>
  )
}
