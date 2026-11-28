'use client'

import { FormEvent, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Plus } from 'lucide-react'
import { addLaunchTask, setLaunchTaskCompleted } from '@/app/actions/launches'
import { Button } from '@/components/ui/button'
import type { LaunchTaskData } from '@/lib/launch-data'

type LaunchTaskListProps = {
  launchId: number
  tasks: LaunchTaskData[]
}

export function LaunchTaskList({ launchId, tasks }: LaunchTaskListProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [message, setMessage] = useState('')
  const completedCount = tasks.filter((task) => task.completed).length

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const title = String(formData.get('task') ?? '')
    setMessage('')

    startTransition(async () => {
      const result = await addLaunchTask(launchId, title)
      if (!result.ok) {
        setMessage(result.message)
        return
      }
      form.reset()
      router.refresh()
    })
  }

  function handleToggle(task: LaunchTaskData) {
    setMessage('')
    startTransition(async () => {
      const result = await setLaunchTaskCompleted(launchId, task.id, !task.completed)
      if (!result.ok) {
        setMessage(result.message)
        return
      }
      router.refresh()
    })
  }

  return (
    <>
      <div aria-label={`${completedCount} of ${tasks.length} tasks complete`} className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length || 1} aria-valuenow={completedCount}>
        <span style={{ width: `${tasks.length ? (completedCount / tasks.length) * 100 : 0}%` }} />
      </div>
      <div className="progress-summary">
        <strong>{completedCount} of {tasks.length} tasks complete</strong>
        <span>{tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}%</span>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <label className="task-row" key={task.id}>
            <input
              checked={task.completed}
              disabled={pending}
              onChange={() => handleToggle(task)}
              type="checkbox"
            />
            <span>{task.title}</span>
            {task.completed && <Check aria-hidden="true" className="task-complete-icon" />}
          </label>
        ))}
        {tasks.length === 0 && <p className="template-hint">Add your first task to give this plan momentum.</p>}
      </div>

      <form className="task-entry" onSubmit={handleAddTask}>
        <label className="sr-only" htmlFor={`new-task-${launchId}`}>Add a checklist task</label>
        <input autoComplete="off" id={`new-task-${launchId}`} maxLength={120} minLength={2} name="task" placeholder="Add a task to this launch…" required />
        <Button aria-label="Add task" className="action-button" disabled={pending} size="sm" type="submit">
          <Plus aria-hidden="true" data-icon="inline-start" />
          <span>Add task</span>
        </Button>
      </form>
      <p aria-live="polite" className="task-notice" role="status">{message}</p>
    </>
  )
}
