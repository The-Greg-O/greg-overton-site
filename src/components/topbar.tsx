import { SectionNav } from '@/components/section-nav'
import { siteConfig } from '@/lib/constants'

export function Topbar() {
  const { firstName, lastName, location, coordinates } = siteConfig.author
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background">
      <div className="shell flex min-h-[var(--header-height)] flex-wrap items-center justify-between gap-x-2 gap-y-2 py-3 sm:justify-start sm:gap-x-6 md:gap-x-5 md:py-2.5">
        <a
          href="#main"
          className="frame lit acid dual display px-3 py-1 text-lg text-acid sm:px-4 sm:py-2 sm:text-2xl sm:leading-none md:px-inset md:py-1.5 md:text-card md:leading-none"
        >
          {firstName} <span className="sm:block">{lastName}</span>
        </a>
        <SectionNav />
        <div className="flex gap-3 sm:ml-auto sm:hidden md:flex">
          <span className="tag">
            <span aria-hidden className="size-2 rounded-full bg-acid" />
            {location}
          </span>
          <span className="tag hidden lg:inline-flex">{coordinates}</span>
        </div>
      </div>
    </header>
  )
}
