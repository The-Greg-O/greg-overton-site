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
          sizes="(max-width: 1152px) 36vw, 385px"
          className="w-full"
          preload
        />
      </div>
      <div className="intro grid gap-5">
        <p className="frame acid lit display p-4 text-2xl leading-tight lg:text-3xl lg:leading-none">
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
        <p className="frame sky lit p-4 leading-relaxed">{siteConfig.tagline}</p>
        <ProfileLinks />
      </div>
    </section>
  )
}
