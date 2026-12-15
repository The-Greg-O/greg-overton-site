import Image from 'next/image'
import { ProjectFilter } from '@/components/project-filter'
import { Section } from '@/components/section'
import { scenes } from '@/data/photos'

export function Projects() {
  return (
    <Section id="projects">
      <ProjectFilter />
      <div className="mt-9 grid gap-gutter sm:grid-cols-3 md:mt-8">
        {scenes.map(({ src, alt, width, height, position, caption }) => (
          <figure key={src}>
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(min-width: 64rem) 19.25rem, (min-width: 40rem) calc((100vw - 6.25rem) / 3), calc(100vw - 2.5rem)"
              className="frame aspect-[3/2] w-full rounded-none object-cover"
              style={{ objectPosition: position }}
            />
            <figcaption className="label mt-3 text-muted">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
