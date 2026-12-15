import { Section } from '@/components/section'
import { currentRole, education, priorRoles, type Role } from '@/data/roles'

function RoleHeading({ role }: { role: Role }) {
  return (
    <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
      <span className="flex flex-1 flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="display text-xl group-[.acid]:text-acid sm:text-2xl">{role.company}</span>
        <span className="leading-snug">{role.title}</span>
      </span>
      <span className="period">{role.period}</span>
    </span>
  )
}

export function Career() {
  return (
    <Section id="career">
      <ol className="timeline grid gap-4">
        <li className="frame acid lit group flex p-4">
          <RoleHeading role={currentRole} />
        </li>
        {priorRoles.map((role) => (
          <li key={role.title} className="frame">
            <details className="group">
              <summary className="flex cursor-pointer items-center gap-3 rounded-lg p-4 hover:bg-raised">
                <RoleHeading role={role} />
                <span aria-hidden className="font-mono text-xl group-open:hidden">
                  +
                </span>
                <span aria-hidden className="hidden font-mono text-xl group-open:inline">
                  −
                </span>
              </summary>
              <div className="space-y-3 border-t border-line p-4 text-sm leading-relaxed">
                {role.summary && <p>{role.summary}</p>}
                <ul className="list-disc space-y-2 pl-5 marker:text-muted">
                  {role.highlights?.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
        <li className="frame flex flex-wrap items-baseline gap-x-3 gap-y-1 p-4">
          <span className="display text-xl sm:text-2xl">{education.school}</span>
          <span>{education.degrees.join(' · ')}</span>
        </li>
      </ol>
    </Section>
  )
}
