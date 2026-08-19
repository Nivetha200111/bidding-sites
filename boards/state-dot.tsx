import Link from 'next/link';
import { BOARD } from '@/lib/board';
import { OpportunityFields, ProjectName, NativeId } from '@/components/OpportunityFields';
import { type BoardViewProps, isClosed, money } from './shared';

export default function StateDotBoard({ mode, opportunities, baseUrl }: BoardViewProps) {
  const detail = mode === 'detail';
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <div className="dot-topbar">
        <div className="wrap">
          Sample letting data for system demonstration &mdash; not an official notice
        </div>
      </div>

      <header className="dot-masthead">
        <div className="wrap">
          <h1>{BOARD.siteName}</h1>
          <p>{BOARD.tagline}</p>
        </div>
      </header>

      <div className="dot-strip">
        <div className="wrap">
          <span>CONSTRUCTION CONTRACTS OFFICE</span>
          <span>LETTING LIST AS OF {today}</span>
          <span>ELECTRONIC BIDS ONLY</span>
        </div>
      </div>

      <main className="dot-main">
        <div className="wrap">
          {detail && (
            <Link href="/" className="dot-back">
              &lt;&lt; Return to letting list
            </Link>
          )}

          <div className="dot-section-head">
            <h2>{detail ? 'Project Detail' : 'Advertisement for Bids'}</h2>
            <hr />
            <p>
              {detail
                ? 'Full project record as advertised.'
                : `${opportunities.length} projects advertised. Bids will be received electronically until the hour stated for each project.`}
            </p>
          </div>

          <div id="opportunities" data-count={opportunities.length}>
            {opportunities.map((o, i) => (
              <article className="opportunity" key={o.opportunity_id} data-opportunity-id={o.opportunity_id}>
                <div className="opp-head">
                  <h3 className="opp-title">
                    {!detail && <>{String(i + 1).padStart(2, '0')}. </>}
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
                </div>

                <OpportunityFields
                  opportunity={o}
                  absoluteUrl={`${baseUrl}${o.source_path}`}
                  render="rows"
                />

                <div className="opp-foot">
                  <span>
                    PROGRAMMED AMOUNT {money(o.estimated_value)} &middot; SET-ASIDE{' '}
                    {o.set_aside_type.toUpperCase()}
                  </span>
                  <span>
                    {isClosed(o.deadline)
                      ? 'BID OPENING PASSED'
                      : `BIDS CLOSE ${o.deadline} 11:00 A.M.`}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <footer className="dot-footer">
        <div className="wrap">
          Sample data generated for demonstration purposes. These projects are not real
          advertisements and must not be used to submit a bid.
        </div>
      </footer>
    </>
  );
}
