import { Link } from 'react-router';

import { COMPANIES } from '@/data';
import { formatCompanyYears, formatProjectCount } from '@/utils';

interface OtherCompaniesProps {
  readonly currentSlug: string;
}

/**
 * The way out of a company page.
 *
 * These pages are not in the main menu, so each one carries the others. The
 * list stays in career order, newest first, which is the order the timeline on
 * the home page uses.
 */
export function OtherCompanies({ currentSlug }: OtherCompaniesProps) {
  const others = COMPANIES.filter((company) => company.slug !== currentSlug);

  if (others.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="other-companies" className="border-line bg-canvas-sunken border-t">
      <div className="shell py-20">
        <h2 id="other-companies" className="font-display text-2xl">
          Other companies
        </h2>

        <ul className="border-line mt-8 border-t">
          {others.map((company) => (
            <li key={company.slug} className="border-line border-b">
              <Link
                to={`/work/${company.slug}`}
                className="group hover:text-clay flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 transition-colors duration-200"
              >
                <span className="font-display text-xl">{company.name}</span>
                <span className="text-ink-subtle font-mono text-xs">
                  {formatCompanyYears(company)}
                  {', '}
                  {formatProjectCount(company.projectCount)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
