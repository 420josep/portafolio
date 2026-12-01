import { useState } from 'react';

import { SectionHeading } from '@/components/ui';
import { FEATURED_PROJECTS, PROJECTS } from '@/data';

import { ProjectCard } from './ProjectCard';

export function FeaturedProjects() {
  const [showAll, setShowAll] = useState(false);
  const rest = PROJECTS.filter((project) => !project.featured);
  const visible = showAll ? [...FEATURED_PROJECTS, ...rest] : FEATURED_PROJECTS;

  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-titulo"
      className="bg-canvas-raised border-line border-y"
    >
      <div className="shell py-section">
        <SectionHeading
          index="02 — Proyectos"
          title="Trabajo destacado"
          id="proyectos-titulo"
          description="Productos en producción, librerías internas e infraestructura. Cada ficha indica el problema que resolvía y mi participación concreta."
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
                ? 'Ver solo los destacados'
                : `Ver los ${String(rest.length)} proyectos restantes`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
