import { ProfileLinks } from '@/components/profile-links'
import { Section } from '@/components/section'
import { labels } from '@/lib/constants'

export function ContactSection() {
  return (
    <Section id="contact">
      <div className="frame flex flex-wrap items-center justify-between gap-6 p-5 sm:p-8">
        <p className="text-lg">{labels.contact}</p>
        <ProfileLinks />
      </div>
    </Section>
  )
}
