import Link from 'next/link';
import { BOARD } from '@/lib/board';
import { OpportunityFields, ProjectName, NativeId } from '@/components/OpportunityFields';
import { type BoardViewProps, isClosed, money, compactMoney, totalValue } from './shared';

export default function BuildLeadBoard({ mode, opportunities, baseUrl }: BoardViewProps) {
  const detail = mode === 'detail';
  const states = new Set(opportunities.map((o) => o.state));

  return (
    <>
      <div className="bl-topbar">
        <div className="wrap">
          <div className="bl-logo">
            <span className="bl-mark" aria-hidden="true">
              B
            </span>
            {BOARD.siteName}
          </div>
          <div className="bl-tabs">
            <span aria-current="page">Projects</span>
            <span>Companies</span>
            <span>Contacts</span>
            <span>Saved Searches</span>
            <span>Reports</span>
          </div>
        </div>
      </div>

      <section className="bl-subhead">
        <div className="wrap">
          <h1>{detail ? 'Project Detail' : 'Bidding Stage Projects'}</h1>
          <p>{BOARD.tagline}</p>
          {!detail && (
            <div className="bl-stats">
              <div className="bl-stat">
                <strong>{opportunities.length}</strong>
                <span>Active projects</span>
              </div>
              <div className="bl-stat">
                <strong>{compactMoney(totalValue(opportunities))}</strong>
                <span>Total value</span>
              </div>
              <div className="bl-stat">
                <strong>{states.size}</strong>
                <span>Markets</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <main className="bl-main">
        <div className="wrap">
          {detail && (
            <Link href="/" className="bl-back">
              &larr; Back to project list
            </Link>
          )}

          <div id="opportunities" data-count={opportunities.length}>
            {opportunities.map((o) => {
              const closed = isClosed(o.deadline);
              return (
                <article className="opportunity" key={o.opportunity_id} data-opportunity-id={o.opportunity_id}>
                  <div className="opp-head">
                    <div>
                      <span className={`bl-badge ${closed ? 'bl-badge--closed' : 'bl-badge--bidding'}`}>
                        {closed ? 'Bid Date Passed' : 'Bidding'}
                      </span>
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
                        {BOARD.nativeIdLabel} <NativeId value={o.native_id} /> &middot; {o.city},{' '}
                        {o.state} &middot; Bid date {o.deadline}
                      </p>
                    </div>
                    <div className="bl-value">
                      <strong>{money(o.estimated_value)}</strong>
                      <span>Est. value</span>
                    </div>
                  </div>

                  <OpportunityFields
                    opportunity={o}
                    absoluteUrl={`${baseUrl}${o.source_path}`}
                    render="grid"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="bl-footer">
        <div className="wrap">
          Sample data generated for demonstration purposes. These projects are not real leads and
          must not be used to submit a bid.
        </div>
      </footer>
    </>
  );
}
