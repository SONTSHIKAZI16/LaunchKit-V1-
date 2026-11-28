'use client'

import { ArrowRight, Mail, Rocket, Sparkles } from 'lucide-react'
import { launchTemplates, type LaunchTemplateId } from '@/lib/launch-templates'

const templateIcons = {
  'product-launch': Rocket,
  'feature-release': Sparkles,
  newsletter: Mail,
} as const

type TemplateCardsProps = {
  onChoose: (templateId: LaunchTemplateId) => void
  compact?: boolean
}

export function TemplateCards({ onChoose, compact = false }: TemplateCardsProps) {
  if (compact) {
    return (
      <div className="quick-template-list">
        {launchTemplates.map((template) => {
          const Icon = templateIcons[template.id]
          return (
            <button className="quick-template" key={template.id} onClick={() => onChoose(template.id)} type="button">
              <span aria-hidden="true" className="template-icon"><Icon /></span>
              <span className="quick-template-copy">
                <strong>{template.name}</strong>
                <span>{template.tasks.length} starter tasks</span>
              </span>
              <ArrowRight aria-hidden="true" />
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="template-grid">
      {launchTemplates.map((template) => {
        const Icon = templateIcons[template.id]
        return (
          <article className="template-card" key={template.id}>
            <span aria-hidden="true" className="template-icon"><Icon /></span>
            <span className="template-tag">{template.eyebrow}</span>
            <h2>{template.name}</h2>
            <p>{template.description}</p>
            <div className="template-card-footer">
              <span>{template.tasks.length} starter tasks</span>
              <button onClick={() => onChoose(template.id)} type="button">
                Use template <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}
