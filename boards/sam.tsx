import Link from 'next/link';
import { BOARD } from '@/lib/board';
import { OpportunityFields, ProjectName, NativeId } from '@/components/OpportunityFields';
import { type BoardViewProps, isClosed } from './shared';

const STATES = ['AZ', 'ND', 'MN'];

export default function SamBoard({ mode, opportunities, baseUrl }: BoardViewProps) {
  const detail = mode === 'detail';

  return (
    <>
      <div className="sam-utility">
        <div className="wrap">
          Sample solicitation data for system demonstration. Not an official procurement system.
        </div>
      </div>

      <header className="sam-masthead">
        <div className="wrap">
          <div className="sam-brand">
            <span className="sam-seal" aria-hidden="true">
              {BOARD.siteShort}
            </span>
            <div>
              <h1>{BOARD.siteName}</h1>
              <p>{BOARD.tagline}</p>
            </div>
          </div>
          <div className="sam-search" aria-hidden="true">
            <span>construction, paving, aggregate</span>
            <em>Search</em>
          </div>
        </div>
      </header>

      <nav className="sam-navbar" aria-label="Primary">
        <div className="wrap">
          <ul>
            <li aria-current="page">Contract Opportunities</li>
            <li>Entity Information</li>
            <li>Wage Determinations</li>
            <li>Assistance Listings</li>
            <li>Data Bank</li>
          </ul>
        </div>
      </nav>

      <div className="wrap sam-body">
        <aside className="sam-facets">
          <h2>Refine Search</h2>
          <div className="sam-facet">
            <h3>Notice Type</h3>
            <ul>
              <li>
                <span className="sam-box" />
                Solicitation
              </li>
              <li>
                <span className="sam-box" />
                Presolicitation
              </li>
              <li>
                <span className="sam-box" />
                Sources Sought
              </li>
            </ul>
          </div>
          <div className="sam-facet">
            <h3>NAICS Code</h3>
            <ul>
              <li>
                <span className="sam-box" />
                237310
              </li>
              <li>
                <span className="sam-box" />
                237990
              </li>
              <li>
                <span className="sam-box" />
                212321
              </li>
            </ul>
          </div>
          <div className="sam-facet">
            <h3>Place of Performance</h3>
            <ul>
              {STATES.map((s) => (
                <li key={s}>
                  <span className="sam-box" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="sam-facet">
            <h3>Set-Aside</h3>
            <ul>
              <li>
                <span className="sam-box" />
                Total Small Business
              </li>
              <li>
                <span className="sam-box" />
                SDVOSB
              </li>
            </ul>
          </div>
        </aside>

        <section>
          {detail && (
            <Link href="/" className="sam-back">
              &larr; Back to search results
            </Link>
          )}

          <div className="sam-results-head">
            <h2>{detail ? 'Opportunity Detail' : 'Contract Opportunities'}</h2>
            <p>
              {detail
                ? '1 notice'
                : `${opportunities.length} notices · sorted by response date`}
            </p>
          </div>

          <div id="opportunities" data-count={opportunities.length}>
            {opportunities.map((o) => (
              <article className="opportunity" key={o.opportunity_id} data-opportunity-id={o.opportunity_id}>
                <h3 className="opp-title">
                  {detail ? (
                    <ProjectName value={o.project_name} />
                  ) : (
                    <Link href={o.source_path}>
                      <ProjectName value={o.project_name} />
                    </Link>
                  )}
                </h3>
                <p className="opp-ref">
                  {BOARD.nativeIdLabel}: <NativeId value={o.native_id} /> &middot;{' '}
                  {BOARD.solicitationLabel}: {o.opportunity_id}
                </p>
                <div className="opp-tags">
                  <span className="opp-tag">NAICS {o.naics}</span>
                  <span className="opp-tag">{o.state}</span>
                  <span className="opp-tag">
                    {isClosed(o.deadline) ? 'Response date passed' : `Responses due ${o.deadline}`}
                  </span>
                </div>
                <OpportunityFields
                  opportunity={o}
                  absoluteUrl={`${baseUrl}${o.source_path}`}
                  render="grid"
                />
              </article>
            ))}
          </div>
        </section>
      </div>

      <footer className="sam-footer">
        <div className="wrap">
          Sample data generated for demonstration purposes. These notices do not represent real
          solicitations and must not be used to submit an offer.
        </div>
      </footer>
    </>
  );
}
