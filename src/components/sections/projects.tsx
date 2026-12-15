import Image from 'next/image'
import { ProjectFilter } from '@/components/project-filter'
import { Section } from '@/components/section'
import { scenes } from '@/data/photos'

export function Projects() {
  return (
    <Section id="projects">
      <ProjectFilter />
      <div className="mt-8 grid grid-cols-2 gap-gutter sm:grid-cols-3">
        {scenes.map(({ src, alt, width, height, position, caption }, index) => (
          <figure key={src} className="group max-sm:first:col-span-2">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={`(min-width: 64rem) 19.25rem, (min-width: 40rem) calc((100vw - 6.25rem) / 3), ${index === 0 ? 'calc(100vw - 2.5rem)' : 'calc(50vw - 1.875rem)'}`}
              className="frame aspect-square max-h-96 w-full rounded-none object-cover group-first:aspect-[3/2] sm:aspect-[3/2]"
              style={{ objectPosition: position }}
            />
            <figcaption className="label mt-3 text-muted max-sm:text-balance">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
