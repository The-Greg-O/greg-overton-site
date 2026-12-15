import type { Project } from '@/data/projects'

interface ProjectCardProps {
  category: string
  project: Project
  heading: 'h3' | 'h4'
}

export function ProjectCard({ category, project, heading: Heading }: ProjectCardProps) {
  return (
    <li className="frame project relative p-gutter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="category label">{category}</span>
        {project.note && <span className="label text-muted">{project.note}</span>}
        {project.url && (
          <span className="font-mono text-lg" aria-hidden>
            ↗
          </span>
        )}
      </div>
      <Heading className="display mt-3 text-2xl md:mt-2.5 md:text-card">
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
      </Heading>
      <p className="mt-2 text-copy leading-normal text-muted">{project.description}</p>
    </li>
  )
}
