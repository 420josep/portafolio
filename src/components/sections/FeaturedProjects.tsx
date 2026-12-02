import { useState } from 'react';

import { SectionHeading } from '@/components/ui';
import { FEATURED_PROJECTS, PROJECTS } from '@/data';

import { ProjectCard } from './ProjectCard';

export function FeaturedProjects() {
  const [showAll, setShowAll] = useState(false);
  const rest = PROJECTS.filter((project) => !project.featured);
  /*
   * Expanded, the full catalog is shown in its own order. Appending the rest
   * after the featured ones restarted the timeline halfway down the list, which
   * put a 2022 project from one employer next to a 2026 one from another.
   */
  const visible = showAll ? PROJECTS : FEATURED_PROJECTS;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-canvas-raised border-line border-y"
    >
      <div className="shell py-section">
        <SectionHeading
          index="02 — Projects"
          title="Selected work"
          id="projects-title"
          description="Products in production, internal libraries and infrastructure. Each entry states the problem it solved and exactly what I did."
        />

        <div className="mt-20 space-y-20">
          {visible.map((project, index) => (
            <div key={project.id}>
              {index > 0 ? <hr className="rule mb-20" /> : null}
              <ProjectCard project={project} index={index} reversed={index % 2 === 1} />
            </div>
          ))}
        </div>

        {rest.length > 0 ? (
          <div className="mt-16 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className="border-line-strong hover:border-ink hover:bg-canvas rounded-full border px-7 py-3 text-sm transition-colors duration-200"
            >
              {showAll
                ? 'Show only the featured ones'
                : `Show the other ${String(rest.length)} projects`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
