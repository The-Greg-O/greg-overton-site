import Image from 'next/image'
import { ProfileLinks } from '@/components/profile-links'
import { Section } from '@/components/section'
import { portrait } from '@/data/photos'
import { labels } from '@/lib/constants'

export function ContactSection() {
  return (
    <Section id="contact">
      <div className="frame grid grid-cols-[auto_1fr] items-center gap-gutter p-5 lg:grid-cols-[auto_1fr_auto]">
        <Image
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          sizes="(min-width: 40rem) 7rem, 5rem"
          className="frame size-20 rounded-none object-cover sm:row-span-2 sm:size-28 lg:row-span-1"
          style={{ objectPosition: portrait.position }}
        />
        <p className="text-lg md:text-base">{labels.contact}</p>
        <div className="col-span-2 sm:col-span-1">
          <ProfileLinks />
        </div>
      </div>
    </Section>
  )
}
