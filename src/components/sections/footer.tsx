import { labels, siteConfig } from '@/lib/constants'
import { Ticker } from '@/components/ticker'

export function Footer() {
  return (
    <footer className="mt-14 border-t border-line bg-background">
      <div className="shell label flex flex-wrap justify-between gap-4 py-6 text-muted motion-safe:pb-20">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <span>
          {labels.updated}{' '}
          <time dateTime={siteConfig.lastUpdated}>{siteConfig.lastUpdatedLabel}</time>
        </span>
        <a
          className="hover:text-sky"
          href={siteConfig.links.repo}
          target="_blank"
          rel="noopener noreferrer"
        >
          {labels.source} <span aria-hidden>↗</span>
        </a>
      </div>
      <Ticker />
    </footer>
  )
}
