'use server'

import { and, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { launches, launchTasks } from '@/lib/db/schema'
import { getLaunchTemplate } from '@/lib/launch-templates'

type ActionResult = { ok: true; launchId?: number } | { ok: false; message: string }

async function requireUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

function parseLaunchDate(value: string) {
  if (!value) return null
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const date = new Date(`${value}T12:00:00.000Z`)
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? undefined : value
}

export async function createLaunch(input: {
  name: string
  description: string
  launchDate: string
  templateId: string
}): Promise<ActionResult> {
  const userId = await requireUserId()
  if (!input || typeof input !== 'object') {
    return { ok: false, message: 'Add the launch details and try again.' }
  }
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const description = typeof input.description === 'string' ? input.description.trim() : ''
  const launchDate = typeof input.launchDate === 'string' ? parseLaunchDate(input.launchDate) : null

  if (name.length < 2 || name.length > 80) {
    return { ok: false, message: 'Give your launch a name between 2 and 80 characters.' }
  }
  if (description.length > 240) {
    return { ok: false, message: 'Keep the description to 240 characters or fewer.' }
  }
  if (launchDate === undefined) {
    return { ok: false, message: 'Choose a valid launch date.' }
  }

  const template = getLaunchTemplate(input.templateId)
  const [launch] = await db
    .insert(launches)
    .values({
      userId,
      name,
      description: description || null,
      launchDate,
      status: 'planning',
    })
    .returning({ id: launches.id })

  await db.insert(launchTasks).values(
    template.tasks.map((title) => ({
      userId,
      launchId: launch.id,
      title,
      completed: false,
    })),
  )

  revalidatePath('/')
  return { ok: true, launchId: launch.id }
}

export async function addLaunchTask(launchId: number, rawTitle: string): Promise<ActionResult> {
  const userId = await requireUserId()
  const title = typeof rawTitle === 'string' ? rawTitle.trim() : ''

  if (!Number.isSafeInteger(launchId) || launchId <= 0) {
    return { ok: false, message: 'Choose a valid launch first.' }
  }
  if (title.length < 2 || title.length > 120) {
    return { ok: false, message: 'Task names must be between 2 and 120 characters.' }
  }

  const [launch] = await db
    .select({ id: launches.id })
    .from(launches)
    .where(and(eq(launches.id, launchId), eq(launches.userId, userId)))
    .limit(1)

  if (!launch) return { ok: false, message: 'That launch could not be found.' }

  await db.insert(launchTasks).values({ userId, launchId, title, completed: false })
  revalidatePath('/')
  return { ok: true }
}

export async function setLaunchTaskCompleted(
  launchId: number,
  taskId: number,
  completed: boolean,
): Promise<ActionResult> {
  const userId = await requireUserId()

  if (
    !Number.isSafeInteger(launchId) ||
    launchId <= 0 ||
    !Number.isSafeInteger(taskId) ||
    taskId <= 0 ||
    typeof completed !== 'boolean'
  ) {
    return { ok: false, message: 'That checklist update is not valid.' }
  }

  const [task] = await db
    .update(launchTasks)
    .set({ completed })
    .where(
      and(
        eq(launchTasks.id, taskId),
        eq(launchTasks.launchId, launchId),
        eq(launchTasks.userId, userId),
      ),
    )
    .returning({ id: launchTasks.id })

  if (!task) return { ok: false, message: 'That task could not be found.' }

  revalidatePath('/')
  return { ok: true }
}
