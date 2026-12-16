import { SectionNav } from '@/components/section-nav'
import { siteConfig } from '@/lib/constants'

export function Topbar() {
  const { firstName, lastName, location, coordinates } = siteConfig.author
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-background max-md:flex max-md:min-h-[var(--header-height)] max-md:data-[mode=hidden]:-translate-y-full max-md:motion-safe:transition-transform">
      <div className="shell flex items-center gap-3 max-md:pb-1 max-sm:px-3 sm:gap-x-6 md:min-h-[var(--header-height)] md:flex-wrap md:gap-x-5 md:gap-y-2 md:py-2.5">
        <a
          href="#main"
          className="frame lit acid dual display px-1.5 py-1 text-acid sm:px-3 sm:text-lg sm:leading-none md:px-inset md:py-1.5 md:text-card md:leading-none"
        >
          {firstName} <span className="block">{lastName}</span>
        </a>
        <SectionNav />
        <div className="ml-auto hidden gap-3 md:flex">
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
