import { useMemo } from 'react';
import { useParams } from 'react-router';

import { CompanyProjectEntry } from '@/components/company/CompanyProjectEntry';
import { CompanySpan } from '@/components/company/CompanySpan';
import { OtherCompanies } from '@/components/company/OtherCompanies';
import { buildCompanyMeta, type PageMeta } from '@/constants/seo';
import { DATA_AS_OF, getCompanyBySlug } from '@/data';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { Company } from '@/types';
import { cn } from '@/utils/cn';
import {
  formatCompanyYears,
  formatMonths,
  formatPeriod,
  formatProjectCount,
  resolvePeriod,
  withBase,
} from '@/utils';

import NotFoundPage from './NotFoundPage';

const VISIBLE_HIGHLIGHTS = 3;

/**
 * Months actually worked at the company: the roles added up, never the distance
 * between the first and the last, which for two stretches six years apart would
 * count the gap as employment.
 */
function roleMonths(company: Company): number {
  return company.roles.reduce((total, role) => {
    const span = resolvePeriod(role.job.period, DATA_AS_OF);

    return total + (span.end - span.start + 1);
  }, 0);
}

/**
 * Everything built for one company, newest work first.
 *
 * The page is organised around the role rather than around the company name: a
 * company with two roles gets two blocks with their own timelines, because the
 * work inside one role belongs together and the gap between two roles is real.
 */
export default function CompanyPage() {
  const { slug } = useParams();
  const company = slug === undefined ? undefined : getCompanyBySlug(slug);

  /* `useDocumentMeta` keeps `meta` in its effect dependencies, so an object
     built inline would rewrite the document head on every render. */
  const meta = useMemo(() => (company ? buildCompanyMeta(company) : undefined), [company]);

  if (!company || !meta) {
    return <NotFoundPage />;
  }

  return <CompanyRecord company={company} meta={meta} />;
}

interface CompanyRecordProps {
  readonly company: Company;
  readonly meta: PageMeta;
}

/* Split out so the hook runs only for a company that exists: calling
   `useDocumentMeta` after an early return is not allowed. */
function CompanyRecord({ company, meta }: CompanyRecordProps) {
  useDocumentMeta(meta);

  const months = roleMonths(company);
  const multiRole = company.roles.length > 1;

  return (
    <>
      <section className="grain shell pt-16 pb-14">
        <a
          href={withBase('/#projects')}
          className="eyebrow text-ink-subtle hover:text-clay inline-flex items-center gap-3 transition-colors duration-200"
        >
          <span aria-hidden="true" className="bg-line-strong inline-block h-px w-8" />
          All projects
        </a>

        <h1 className="text-display-lg font-display mt-8">{company.name}</h1>

        <p className="text-lead text-ink-muted mt-6 max-w-3xl">
          {company.roles[0]?.job.role}
          {multiRole ? ` across ${String(company.roles.length)} roles` : ''}
          {', '}
          {formatCompanyYears(company)}
          {'. '}
          {formatProjectCount(company.projectCount)} over {formatMonths(months)}.
        </p>
      </section>

      {company.roles.map((role, index) => (
        <section
          key={role.job.id}
          aria-labelledby={`role-${role.job.id}`}
          /* Alternating surfaces keep two roles at the same company from
             reading as one continuous stretch of work. */
          className={cn('border-line border-t', index % 2 === 0 ? 'bg-canvas-raised' : '')}
        >
          <div className="shell py-section">
            <header className="grid gap-x-10 gap-y-3 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="eyebrow text-ink-subtle">{formatPeriod(role.job.period)}</p>
                {role.job.location ? (
                  <p className="text-ink-subtle mt-2 font-mono text-xs">{role.job.location}</p>
                ) : null}
              </div>
              <div className="lg:col-span-9">
                <h2 id={`role-${role.job.id}`} className="font-display text-display-md">
                  {role.job.role}
                </h2>
                <ul className="mt-6 max-w-3xl space-y-3">
                  {role.job.highlights.slice(0, VISIBLE_HIGHLIGHTS).map((highlight) => (
                    <li key={highlight.slice(0, 32)} className="text-ink-muted flex gap-3 text-sm">
                      <span
                        aria-hidden="true"
                        className="bg-line-strong mt-2.5 h-px w-3 shrink-0"
                      />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>

                {role.job.highlights.length > VISIBLE_HIGHLIGHTS ? (
                  <details className="group mt-5 max-w-3xl">
                    <summary className="text-ink hover:text-clay marker:content-none inline-flex cursor-pointer items-center gap-2 text-sm transition-colors">
                      <span className="border-ink/30 group-hover:border-clay border-b pb-0.5">
                        {`Show ${String(role.job.highlights.length - VISIBLE_HIGHLIGHTS)} more responsibilities`}
                      </span>
                    </summary>
                    <ul className="mt-4 space-y-3">
                      {role.job.highlights.slice(VISIBLE_HIGHLIGHTS).map((highlight) => (
                        <li
                          key={highlight.slice(0, 32)}
                          className="text-ink-muted flex gap-3 text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="bg-line-strong mt-2.5 h-px w-3 shrink-0"
                          />
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : null}
              </div>
            </header>

            <CompanySpan role={role} />

            <div className="mt-20 space-y-20">
              {role.projects.map((project, projectIndex) => (
                <div key={project.id}>
                  {projectIndex > 0 ? <hr className="rule mb-20" /> : null}
                  <CompanyProjectEntry project={project} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <OtherCompanies currentSlug={company.slug} />
    </>
  );
}
