export const launchTemplates = [
  {
    id: 'product-launch',
    name: 'Product launch',
    eyebrow: 'Go to market',
    description: 'A thoughtful, end-to-end plan for getting a new product out into the world.',
    tasks: [
      'Define your launch goals and success metrics',
      'Finalize positioning and core messaging',
      'Prepare the landing page and signup flow',
      'Create launch-day content and announcements',
      'Review product onboarding and support docs',
      'Invite a small group for a final beta pass',
      'Schedule launch emails and social posts',
      'Publish, monitor, and collect early feedback',
    ],
  },
  {
    id: 'feature-release',
    name: 'Feature release',
    eyebrow: 'Product update',
    description: 'Coordinate the details behind a feature your customers will notice.',
    tasks: [
      'Confirm the release scope and success metric',
      'Review edge cases and accessibility',
      'Write help-center and in-product copy',
      'Prepare the release note and demo',
      'Brief customer-facing teammates',
      'Ship and review customer feedback',
    ],
  },
  {
    id: 'newsletter',
    name: 'Newsletter launch',
    eyebrow: 'Audience building',
    description: 'Set up a repeatable first issue and make it easy to find your readers.',
    tasks: [
      'Choose the newsletter promise and cadence',
      'Set up the signup page and welcome email',
      'Draft and edit the first issue',
      'Invite your first readers',
      'Schedule the send and announcement',
      'Review opens, replies, and next steps',
    ],
  },
] as const

export type LaunchTemplateId = (typeof launchTemplates)[number]['id']

export function getLaunchTemplate(id: string) {
  return launchTemplates.find((template) => template.id === id) ?? launchTemplates[0]
}
