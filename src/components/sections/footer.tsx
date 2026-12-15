import { labels, siteConfig } from '@/lib/constants'
import { Ticker } from '@/components/ticker'

export function Footer() {
  return (
    <footer className="relative mt-section border-t border-line bg-background">
      <div className="shell label flex flex-wrap justify-between gap-inset py-6 text-muted motion-safe:pb-20 md:pt-5 md:motion-safe:pb-16 md:motion-reduce:pb-5">
        <span>
          © {siteConfig.copyrightYear} {siteConfig.name}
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
      <span id="page-end" aria-hidden className="absolute bottom-0 left-0 size-px" />
    </footer>
  )
}
