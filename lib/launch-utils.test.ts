import { describe, expect, it } from 'vitest'
import { getLaunchTemplate, launchTemplates } from './launch-templates'
import { completionPercentage, daysUntilLaunch, formatLaunchDate, summarizeLaunches } from './launch-utils'

describe('launch templates', () => {
  it('provides usable, uniquely identified checklists', () => {
    const ids = launchTemplates.map((template) => template.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(launchTemplates.every((template) => template.tasks.length > 0)).toBe(true)
    expect(launchTemplates.every((template) => template.tasks.every((task) => task.trim().length > 0))).toBe(true)
  })

  it('falls back to a safe default template for an unknown key', () => {
    expect(getLaunchTemplate('not-a-template').id).toBe('product-launch')
  })
})

describe('launch progress helpers', () => {
  it('handles empty and bounded completion counts', () => {
    expect(completionPercentage(0, 0)).toBe(0)
    expect(completionPercentage(2, 4)).toBe(50)
    expect(completionPercentage(8, 4)).toBe(100)
    expect(completionPercentage(-1, 4)).toBe(0)
  })

  it('calculates days to launch using calendar dates', () => {
    const today = new Date('2026-11-28T22:00:00.000Z')
    expect(daysUntilLaunch('2026-12-01', today)).toBe(3)
    expect(daysUntilLaunch('2026-11-28', today)).toBe(0)
    expect(daysUntilLaunch('2026-11-26', today)).toBe(-2)
    expect(daysUntilLaunch(null, today)).toBeNull()
  })

  it('formats a date-only value without shifting its day', () => {
    expect(formatLaunchDate('2026-12-01')).toBe('Dec 1, 2026')
    expect(formatLaunchDate(null)).toBe('Date not set')
  })

  it('summarizes tasks and picks the nearest upcoming dated launch', () => {
    const summary = summarizeLaunches([
      { name: 'Later', launchDate: '2026-12-10', tasks: [{ completed: true }, { completed: false }] },
      { name: 'Soon', launchDate: '2026-12-01', tasks: [{ completed: true }] },
      { name: 'Past', launchDate: '2026-11-20', tasks: [{ completed: false }] },
    ], new Date('2026-11-28T12:00:00.000Z'))

    expect(summary.launchCount).toBe(3)
    expect(summary.completedTasks).toBe(2)
    expect(summary.totalTasks).toBe(4)
    expect(summary.completionPercent).toBe(50)
    expect(summary.nextLaunch).toEqual({ name: 'Soon', days: 3 })
  })
})
