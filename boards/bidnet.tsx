import Link from 'next/link';
import { BOARD } from '@/lib/board';
import { OpportunityFields, ProjectName, NativeId } from '@/components/OpportunityFields';
import { type BoardViewProps, isClosed, money } from './shared';

export default function BidNetBoard({ mode, opportunities, baseUrl }: BoardViewProps) {
  const detail = mode === 'detail';

  return (
    <>
      <div className="pb-header">
        <div className="wrap">
          <div className="pb-logo">
            <span className="pb-mark" aria-hidden="true">
              P
            </span>
            {BOARD.siteName}
          </div>
          <nav aria-label="Primary">
            <span>Open Solicitations</span>
            <span>Purchasing Groups</span>
            <span>Awards</span>
            <span>Vendor Registration</span>
          </nav>
        </div>
      </div>

      <section className="pb-hero">
        <div className="wrap">
          <h1>{detail ? 'Solicitation Detail' : 'Open Solicitations'}</h1>
          <p>{BOARD.tagline}</p>
          <div className="pb-searchbar" aria-hidden="true">
            <span>Search by keyword, category or purchasing group</span>
            <em>Search</em>
          </div>
        </div>
      </section>

      <main className="pb-main">
        <div className="wrap">
          {detail && (
            <Link href="/" className="pb-back">
              &larr; Back to all solicitations
            </Link>
          )}

          <div className="pb-toolbar">
            <h2>{detail ? 'Solicitation' : 'Results'}</h2>
            <p>
              {opportunities.length} {opportunities.length === 1 ? 'solicitation' : 'solicitations'}{' '}
              &middot; sorted by closing date
            </p>
          </div>

          <div className={detail ? '' : 'pb-grid'} id="opportunities" data-count={opportunities.length}>
            {opportunities.map((o) => {
              const closed = isClosed(o.deadline);
              return (
                <article className="opportunity" key={o.opportunity_id} data-opportunity-id={o.opportunity_id}>
                  <div className="opp-pills">
                    <span className={`pb-pill ${closed ? 'pb-pill--closed' : 'pb-pill--open'}`}>
                      {closed ? 'Closed' : 'Open'}
                    </span>
                    <span className="pb-pill pb-pill--group">{o.state} Purchasing Group</span>
                  </div>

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
                    {BOARD.nativeIdLabel}: <NativeId value={o.native_id} />
                  </p>

                  <OpportunityFields
                    opportunity={o}
                    absoluteUrl={`${baseUrl}${o.source_path}`}
                    render="grid"
                  />

                  <div className="opp-foot">
                    <span>
                      {money(o.estimated_value)} &middot; {closed ? 'Closed' : 'Closes'}{' '}
                      {o.deadline}
                    </span>
                    {!detail && (
                      <Link href={o.source_path} className="pb-cta">
                        View details
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="pb-footer">
        <div className="wrap">
          Sample data generated for demonstration purposes. These solicitations are not real and
          must not be used to submit a bid.
        </div>
      </footer>
    </>
  );
}
