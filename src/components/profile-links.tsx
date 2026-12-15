import { profiles } from '@/lib/constants'

export function ProfileLinks() {
  return (
    <div className="flex flex-wrap gap-gutter">
      {profiles.map(({ href, label }, index) => (
        <a
          key={href}
          className={`profile-link lit ${index === 0 ? 'acid' : 'sky'}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
          <svg
            aria-hidden
            className="md:size-4"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 15 15 3M4 3h11v11" />
          </svg>
        </a>
      ))}
    </div>
  )
}
