'use client'

import { FormEvent, useEffect, useRef, useState, useTransition } from 'react'
import { X } from 'lucide-react'
import { createLaunch } from '@/app/actions/launches'
import { Button } from '@/components/ui/button'
import { getLaunchTemplate, launchTemplates, type LaunchTemplateId } from '@/lib/launch-templates'

type CreateLaunchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  templateId: LaunchTemplateId
  onCreated: (launchId: number) => void
}

export function CreateLaunchDialog({ open, onOpenChange, templateId, onCreated }: CreateLaunchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<LaunchTemplateId>(templateId)
  const [message, setMessage] = useState('')
  const [pending, startTransition] = useTransition()
  const template = getLaunchTemplate(selectedTemplate)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const description = String(data.get('description') ?? '')
    const launchDate = String(data.get('launchDate') ?? '')
    setMessage('')

    startTransition(async () => {
      const result = await createLaunch({ name, description, launchDate, templateId: selectedTemplate })
      if (!result.ok) {
        setMessage(result.message)
        return
      }
      if (result.launchId !== undefined) onCreated(result.launchId)
      onOpenChange(false)
    })
  }

  return (
    <dialog
      aria-labelledby="create-launch-title"
      className="launch-dialog"
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClose={() => onOpenChange(false)}
      ref={dialogRef}
    >
      <div className="dialog-content">
        <div className="dialog-heading">
          <div>
            <h2 id="create-launch-title">Start a new launch</h2>
            <p>Give the plan a name. You can adjust every task as you go.</p>
          </div>
          <button aria-label="Close dialog" className="dialog-close" onClick={() => onOpenChange(false)} type="button"><X aria-hidden="true" /></button>
        </div>

        <form className="dialog-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="launch-name">Launch name</label>
            <input autoFocus id="launch-name" maxLength={80} minLength={2} name="name" placeholder="e.g. Summer product launch" required />
          </div>
          <div className="form-field">
            <label htmlFor="launch-description">What are you launching?</label>
            <textarea id="launch-description" maxLength={240} name="description" placeholder="A short note to keep the goal in focus." />
          </div>
          <div className="form-field">
            <label htmlFor="launch-date">Target launch date (optional)</label>
            <input id="launch-date" name="launchDate" type="date" />
          </div>
          <div className="form-field">
            <label htmlFor="launch-template">Start with a checklist</label>
            <select id="launch-template" onChange={(event) => setSelectedTemplate(event.target.value as LaunchTemplateId)} value={selectedTemplate}>
              {launchTemplates.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            <p className="template-hint">{template.tasks.length} practical starter tasks — edit or add your own after setup.</p>
          </div>
          <p aria-live="polite" className="form-message" role="status">{message}</p>
          <div className="dialog-actions">
            <Button disabled={pending} onClick={() => onOpenChange(false)} type="button" variant="outline">Cancel</Button>
            <Button disabled={pending} type="submit">{pending ? 'Creating…' : 'Create launch'}</Button>
          </div>
        </form>
      </div>
    </dialog>
  )
}
