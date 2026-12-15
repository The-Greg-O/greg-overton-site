import { ProjectFilter } from '@/components/project-filter'
import { Section } from '@/components/section'
import { projectThemes, themeColors, type Project, type ProjectTheme } from '@/data/projects'

function ProjectCard({ theme, project }: { theme: ProjectTheme; project: Project }) {
  return (
    <li
      className="frame project relative p-5"
      style={{ '--accent': themeColors[theme.key] } as React.CSSProperties}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="category label">{theme.label}</span>
        {project.note && <span className="label text-muted">{project.note}</span>}
        {project.url && (
          <span className="font-mono text-lg" aria-hidden>
            ↗
          </span>
        )}
      </div>
      <h3 className="display mt-3 text-2xl">
        {project.url ? (
          <a
            href={project.url}
            className="after:absolute after:inset-0 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            {project.name}
          </a>
        ) : (
          project.name
        )}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
    </li>
  )
}

export function Projects() {
  const categories = projectThemes.map(({ key, label }) => ({ key, label }))
  const cards = projectThemes
    .flatMap((theme) =>
      theme.items.map((project, index) => ({
        category: theme.key,
        index,
        content: <ProjectCard key={project.name} theme={theme} project={project} />,
      }))
    )
    .sort((a, b) => a.index - b.index)

  return (
    <Section id="projects">
      <ProjectFilter categories={categories} cards={cards} />
    </Section>
  )
}
