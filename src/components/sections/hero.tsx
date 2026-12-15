import Image from 'next/image'
import { ProfileLinks } from '@/components/profile-links'
import { labels, siteConfig } from '@/lib/constants'
import { currentRole } from '@/data/roles'

export function Hero() {
  return (
    <section id="profile" className="hero">
      <h1 className="display hero-name">{siteConfig.name}</h1>
      <div className="portrait frame acid dual lit overflow-hidden">
        <Image
          src="/images/portrait-caricature.png"
          alt={labels.portrait}
          width={366}
          height={366}
          sizes="(min-width: 64rem) 342px, (min-width: 40rem) calc(36vw - 1.69rem), calc(36vw - 1.15rem)"
          className="w-full"
          preload
        />
      </div>
      <div className="intro grid gap-gutter">
        <p className="frame acid lit display p-inset text-2xl leading-tight md:text-card lg:text-role lg:leading-none">
          {currentRole.title}
          <br />
          {labels.at}{' '}
          <a
            href={siteConfig.author.employerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-acid hover:underline"
          >
            {currentRole.company}
          </a>{' '}
          — {labels.employerFocus}
        </p>
        <p className="frame sky lit p-inset leading-relaxed md:leading-normal">
          {siteConfig.tagline}
        </p>
        <ProfileLinks />
      </div>
    </section>
  )
}
