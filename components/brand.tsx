import Link from 'next/link'

export function Brand({ href = '/' }: { href?: string }) {
  return (
    <Link aria-label="Mthiya LaunchKit home" className="brand-lockup" href={href}>
      <span aria-hidden="true" className="brand-mark">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M6 15.5 11.2 10.3 17.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11.2 4H17.5V10.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 20h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-name">Mthiya LaunchKit</span>
    </Link>
  )
}
