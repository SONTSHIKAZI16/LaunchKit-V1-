import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleCheck,
  Layers3,
  ListChecks,
  Sparkles,
  Target,
} from 'lucide-react'
import { Brand } from '@/components/brand'

const features = [
  {
    icon: Target,
    number: '01',
    title: 'Start with the why',
    description: 'Get clear on what you are launching and the moment you are working toward.',
  },
  {
    icon: Layers3,
    number: '02',
    title: 'Make the plan yours',
    description: 'Begin with a thoughtful template, then shape the steps around your launch.',
  },
  {
    icon: ListChecks,
    number: '03',
    title: 'Keep the next step close',
    description: 'See what is done, what is moving, and what deserves your focus next.',
  },
]

const previewTasks = [
  { label: 'Write the one-line product promise', complete: true },
  { label: 'Choose your first launch audience', complete: true },
  { label: 'Shape the launch page', complete: true },
  { label: 'Prepare the announcement', complete: false },
]

export function LaunchLanding() {
  return (
    <div className="landing-shell">
      <header className="landing-nav">
        <Brand />
        <nav aria-label="Main navigation" className="site-navigation">
          <Link className="site-nav-link" href="#how-it-works">How it works</Link>
          <Link className="site-nav-link" href="#toolkit">The toolkit</Link>
        </nav>
        <div className="landing-nav-actions">
          <Link className="text-link" href="/sign-in">Sign in</Link>
          <Link className="button-link nav-cta" href="/sign-up">Get started <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </header>

      <main>
        <section aria-labelledby="landing-title" className="landing-main landing-hero">
          <div className="hero-copy">
            <span className="eyebrow"><span aria-hidden="true" className="eyebrow-dot" /> A little more clarity, from day one</span>
            <h1 className="landing-title" id="landing-title">A good idea deserves a <span>great launch.</span></h1>
            <p className="landing-lead">
              Turn all the moving pieces into a plan you can actually follow. Mthiya LaunchKit helps you focus on the next step, right through launch day.
            </p>
            <div className="landing-actions">
              <Link className="button-link primary-link" href="/sign-up">Plan your launch <ArrowRight aria-hidden="true" /></Link>
              <Link className="secondary-cta" href="#how-it-works">Take a closer look <ArrowUpRight aria-hidden="true" /></Link>
            </div>
            <p className="hero-note"><Sparkles aria-hidden="true" /> One clear plan. More room for the work that matters.</p>
          </div>

          <aside aria-label="Example launch plan preview" className="launch-illustration">
            <div aria-hidden="true" className="preview-orbit preview-orbit-one" />
            <div aria-hidden="true" className="preview-orbit preview-orbit-two" />
            <div className="illustration-topbar">
              <div aria-hidden="true" className="illustration-window-dots"><span /><span /><span /></div>
              <span>MTHIYA / YOUR WORKSPACE</span>
              <span aria-hidden="true" className="preview-menu">•••</span>
            </div>
            <div className="illustration-card">
              <div className="illustration-heading">
                <div>
                  <span className="illustration-label">YOUR NEXT BIG THING</span>
                  <h2>Product launch</h2>
                </div>
                <span className="date-pill"><CalendarDays aria-hidden="true" /> In 12 days</span>
              </div>
              <div className="preview-progress-heading"><span>Launch checklist</span><span>3 of 6 done</span></div>
              <div aria-label="3 of 6 tasks completed" className="illustration-progress" role="progressbar" aria-valuemin={0} aria-valuemax={6} aria-valuenow={3}>
                <span style={{ width: '50%' }} />
              </div>
              <div className="preview-task-list">
                {previewTasks.map(({ label, complete }) => (
                  <div className={`preview-task${complete ? ' is-complete' : ''}`} key={label}>
                    <span aria-hidden="true" className="illustration-check">{complete && <Check />}</span>
                    <span>{label}</span>
                    {complete && <CircleCheck aria-hidden="true" className="preview-task-status" />}
                  </div>
                ))}
              </div>
              <div className="preview-next-step"><span className="preview-next-step-icon"><ArrowUpRight aria-hidden="true" /></span><span><strong>Up next</strong><br />Share the story with your team</span></div>
            </div>
            <div aria-hidden="true" className="preview-caption"><span>YOUR LAUNCH, ONE CLEAR VIEW</span><span>01 / 03</span></div>
          </aside>
        </section>

        <section aria-labelledby="how-it-works-title" className="how-section" id="how-it-works">
          <div className="section-intro">
            <span className="section-kicker">A SMALLER STEP, A BIGGER PICTURE</span>
            <h2 id="how-it-works-title">Less keeping track.<br /><span>More moving forward.</span></h2>
            <p>Your launch has a lot of pieces. Keep the important ones in view, without adding another complicated system.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, number, title, description }) => (
              <article className="feature-card" key={number}>
                <div className="feature-card-top"><span className="feature-icon"><Icon aria-hidden="true" /></span><span className="feature-number">{number}</span></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="toolkit-title" className="launch-cta" id="toolkit">
          <div className="cta-mark" aria-hidden="true"><ArrowUpRight /></div>
          <div className="cta-copy">
            <span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2 id="toolkit-title">Make space for a launch you&apos;re proud of.</h2>
            <p>Bring the big goal and the next small step into the same view.</p>
          </div>
          <Link className="button-link cta-button" href="/sign-up">Create your plan <ArrowRight aria-hidden="true" /></Link>
        </section>
      </main>

      <footer className="site-footer">
        <Brand />
        <span>For the big idea, and every step that gets it there.</span>
        <div className="footer-links"><Link href="#how-it-works">How it works</Link><Link href="/sign-in">Sign in</Link></div>
      </footer>
    </div>
  )
}
