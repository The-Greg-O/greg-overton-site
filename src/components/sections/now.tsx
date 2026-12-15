import { Section } from '@/components/section'
import { currentModules, currentRole } from '@/data/roles'

export function Now() {
  return (
    <Section id="now">
      <article className="frame acid lit p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="display text-2xl sm:text-3xl">
            {currentRole.title} ·{' '}
            <a
              href={currentRole.companyUrl}
              className="text-acid hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {currentRole.company}
            </a>
          </h3>
          <span className="period">{currentRole.period}</span>
        </div>
        <p className="my-5 max-w-3xl leading-relaxed">{currentRole.summary}</p>
        <ol className="grid gap-4 md:grid-cols-3">
          {currentModules.map(({ label, body }) => (
            <li key={label} className="module">
              <h4 className="label">{label}</h4>
              <p className="mt-2 text-sm leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </article>
    </Section>
  )
}
