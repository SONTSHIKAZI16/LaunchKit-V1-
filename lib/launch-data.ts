import { and, asc, desc, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import { launches, launchTasks } from '@/lib/db/schema'

export type LaunchTaskData = {
  id: number
  title: string
  completed: boolean
}

export type LaunchData = {
  id: number
  name: string
  description: string | null
  status: string
  launchDate: string | null
  tasks: LaunchTaskData[]
}

export async function getUserLaunches(userId: string): Promise<LaunchData[]> {
  const launchRows = await db
    .select()
    .from(launches)
    .where(eq(launches.userId, userId))
    .orderBy(desc(launches.createdAt))

  if (launchRows.length === 0) return []

  const ids = launchRows.map((launch) => launch.id)
  const taskRows = await db
    .select({
      id: launchTasks.id,
      launchId: launchTasks.launchId,
      title: launchTasks.title,
      completed: launchTasks.completed,
    })
    .from(launchTasks)
    .where(and(eq(launchTasks.userId, userId), inArray(launchTasks.launchId, ids)))
    .orderBy(asc(launchTasks.id))

  const tasksByLaunch = new Map<number, LaunchTaskData[]>()
  for (const task of taskRows) {
    const existing = tasksByLaunch.get(task.launchId) ?? []
    existing.push({ id: task.id, title: task.title, completed: task.completed })
    tasksByLaunch.set(task.launchId, existing)
  }

  return launchRows.map((launch) => ({
    id: launch.id,
    name: launch.name,
    description: launch.description,
    status: launch.status,
    launchDate: launch.launchDate ? launch.launchDate.slice(0, 10) : null,
    tasks: tasksByLaunch.get(launch.id) ?? [],
  }))
}
