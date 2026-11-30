import Link from 'next/link'
import { ArrowRight, CalendarDays, Check, CircleCheck, Layers3, ListChecks, Sparkles } from 'lucide-react'
import { Brand } from '@/components/brand'

const features = [
  {
    icon: ListChecks,
    title: 'Know what comes next',
    description: 'Turn the big, blurry goal into a clear checklist you can actually move through.',
  },
  {
    icon: Layers3,
    title: 'Start with a solid plan',
    description: 'Use a launch template for products, feature releases, or your next newsletter.',
  },
  {
    icon: CalendarDays,
    title: 'Keep the date in view',
    description: 'Track progress and the launch date together, without another sprawling spreadsheet.',
  },
]

export function LaunchLanding() {
  return (
    <div className="landing-shell">
      <header className="landing-nav">
        <Brand />
        <nav aria-label="Main navigation" className="landing-nav-actions">
          <Link className="text-link" href="/sign-in">Sign in</Link>
          <Link className="button-link" href="/sign-up">Create account <ArrowRight aria-hidden="true" /></Link>
        </nav>
      </header>

      <main className="landing-main">
        <section aria-labelledby="landing-title" className="landing-hero">
          <div>
            <span className="eyebrow"><span aria-hidden="true" className="eyebrow-dot" /> A calmer way to launch</span>
            <h1 className="landing-title" id="landing-title">Your next big launch <span>starts here.</span></h1>
            <p className="landing-lead">
              Bring the moving pieces together. Mthiya LaunchKit gives your idea a plan, your plan a pace, and your team a clear next step.
            </p>
            <div className="landing-actions">
              <Link className="button-link primary-link" href="/sign-up">Build your launch plan <ArrowRight aria-hidden="true" /></Link>
              <Link className="button-link" href="/sign-in">I already have an account</Link>
            </div>
            <div className="landing-proof">
              <div aria-hidden="true" className="avatar-stack"><span>PL</span><span>MK</span><span>UX</span></div>
              <span>One clear plan. A lot less launch-week chaos.</span>
            </div>
          </div>

          <div aria-label="Sample launch checklist preview" className="launch-illustration">
            <div aria-hidden="true" className="illustration-glow" />
            <div className="illustration-topbar">
              <div aria-hidden="true" className="illustration-window-dots"><span /><span /><span /></div>
              <span>MTHIYA LAUNCHKIT / SAMPLE PLAN</span>
              <span>•••</span>
            </div>
            <div className="illustration-card">
              <div className="illustration-heading">
                <div>
                  <span className="illustration-label">YOUR NEXT MILESTONE</span>
                  <h2>Product launch</h2>
                </div>
                <span className="date-pill">In 18 days</span>
              </div>
              <div aria-label="3 of 6 tasks completed" className="illustration-progress" role="progressbar" aria-valuemin={0} aria-valuemax={6} aria-valuenow={3}>
                <span style={{ width: '50%' }} />
              </div>
              <div className="illustration-meta"><span>3 of 6 tasks complete</span><span>50%</span></div>
              <div className="illustration-task-list">
                <div className="illustration-row"><span aria-hidden="true" className="illustration-check"><Check /></span><span>Set your launch goals</span></div>
                <div className="illustration-row"><span aria-hidden="true" className="illustration-check"><Check /></span><span>Finalize the product story</span></div>
                <div className="illustration-row"><span aria-hidden="true" className="illustration-check"><Check /></span><span>Review the signup experience</span></div>
                <div className="illustration-row"><span aria-hidden="true" className="illustration-check pending" /><span>Prepare your launch announcement</span></div>
              </div>
              <div className="illustration-footer"><span><CircleCheck aria-hidden="true" /> A plan that moves with you</span><span>JUST FOR YOU</span></div>
            </div>
          </div>
        </section>

        <section aria-label="How Mthiya LaunchKit helps" className="landing-features">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="feature-card" key={title}>
              <span aria-hidden="true" className="feature-icon"><Icon /></span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>
        <div className="landing-proof"><Sparkles aria-hidden="true" /> A little structure goes a long way.</div>
      </main>
    </div>
  )
}
