const DAY_IN_MS = 24 * 60 * 60 * 1000

export function completionPercentage(completedCount: number, totalCount: number) {
  if (totalCount <= 0) return 0
  return Math.round((Math.min(Math.max(completedCount, 0), totalCount) / totalCount) * 100)
}

type LaunchSummaryInput = {
  name: string
  launchDate: string | null
  tasks: { completed: boolean }[]
}

export function summarizeLaunches<T extends LaunchSummaryInput>(launches: T[], today = new Date()) {
  const totalTasks = launches.reduce((total, launch) => total + launch.tasks.length, 0)
  const completedTasks = launches.reduce(
    (total, launch) => total + launch.tasks.filter((task) => task.completed).length,
    0,
  )
  const nextLaunch =
    launches
      .map((launch) => ({ name: launch.name, days: daysUntilLaunch(launch.launchDate, today) }))
      .filter((launch): launch is { name: string; days: number } => launch.days !== null && launch.days >= 0)
      .sort((a, b) => a.days - b.days)[0] ?? null

  return {
    launchCount: launches.length,
    totalTasks,
    completedTasks,
    completionPercent: completionPercentage(completedTasks, totalTasks),
    nextLaunch,
  }
}

export function daysUntilLaunch(launchDate: string | null, today = new Date()) {
  if (!launchDate) return null

  const [year, month, day] = launchDate.slice(0, 10).split('-').map(Number)
  if (!year || !month || !day) return null

  const target = Date.UTC(year, month - 1, day)
  const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  return Math.ceil((target - todayUtc) / DAY_IN_MS)
}

export function formatLaunchDate(launchDate: string | null) {
  if (!launchDate) return 'Date not set'
  const date = new Date(`${launchDate.slice(0, 10)}T12:00:00.000Z`)
  if (Number.isNaN(date.getTime())) return 'Date not set'

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}
