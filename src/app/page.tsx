import type { Metadata } from 'next'
import { Hero } from '@/components/sections/hero'
import { Now } from '@/components/sections/now'
import { Career } from '@/components/sections/career'
import { Projects } from '@/components/sections/projects'
import { ContactSection } from '@/components/sections/contact-section'
import { Footer } from '@/components/sections/footer'
import { Topbar } from '@/components/topbar'
import { labels } from '@/lib/constants'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2"
      >
        {labels.skip}
      </a>
      <Topbar />
      <main id="main" tabIndex={-1} className="shell space-y-section focus:outline-none">
        <Hero />
        <Now />
        <Career />
        <Projects />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
