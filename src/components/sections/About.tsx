import { Reveal, SectionHeading } from '@/components/ui';
import { PROFILE } from '@/data';

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="shell py-section">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading index="01 — Sobre mí" title="Perfil" id="sobre-mi-titulo" />
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <div className="space-y-6">
              {PROFILE.summary.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className={
                    index === 0 ? 'text-lead text-ink' : 'text-ink-muted text-base leading-relaxed'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <h3 className="eyebrow text-ink-subtle border-line mt-16 border-t pt-8">
            Áreas de especialización
          </h3>
          <ul className="mt-8 grid gap-10 sm:grid-cols-2">
            {PROFILE.focusAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 0.06}>
                <li className="list-none">
                  <p className="font-mono text-xs text-clay">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h4 className="font-display mt-3 text-xl">{area.title}</h4>
                  <p className="text-ink-muted mt-3 text-sm leading-relaxed">{area.description}</p>
                </li>
              </Reveal>
            ))}
          </ul>

          <dl className="border-line mt-16 grid gap-8 border-t pt-8 sm:grid-cols-2">
            <div>
              <dt className="eyebrow text-ink-subtle">Formación</dt>
              {PROFILE.education.map((item) => (
                <dd key={item.id} className="mt-3 text-sm">
                  <span className="block">{item.qualification}</span>
                  <span className="text-ink-subtle block text-xs">
                    {item.institution} · {item.period.start.slice(0, 4)}–
                    {item.period.end === 'present' ? 'actualidad' : item.period.end.slice(0, 4)}
                    {item.note ? ` · ${item.note}` : ''}
                  </span>
                </dd>
              ))}
            </div>
            <div>
              <dt className="eyebrow text-ink-subtle">Certificaciones e idiomas</dt>
              {PROFILE.certifications.map((item) => (
                <dd key={item.id} className="mt-3 text-sm">
                  <span className="block">{item.name}</span>
                  <span className="text-ink-subtle block text-xs">{item.issuer}</span>
                </dd>
              ))}
              <dd className="text-ink-subtle mt-4 text-xs">
                {PROFILE.languages
                  .map((language) => `${language.name}: ${language.level}`)
                  .join(' · ')}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
