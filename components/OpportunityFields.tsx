import type { Opportunity } from '@/lib/types';

/**
 * The extraction contract, shared verbatim by all four boards.
 *
 * The sites look nothing alike, but a record is a record everywhere:
 *
 *   1. The record root is `article.opportunity[data-opportunity-id]`.
 *   2. Every `[data-field]` element carries `data-field` as its ONLY
 *      attribute, and contains plain text - no child elements, no labels,
 *      no formatting.
 *
 * So `/data-field="agency">([^<]*)/` extracts a value on any of the four sites
 * without a DOM parser, and one parser handles all of them. Boards may wrap
 * this block in whatever layout they like; they must not restyle the fields by
 * adding attributes to the `[data-field]` elements or nesting markup inside
 * them. Style the wrapper instead.
 *
 * `render` controls only the surrounding presentation:
 *   grid  - label above value, in a responsive grid
 *   rows  - label/value pairs as table-like rows
 *   plain - values only, no labels
 */
export function OpportunityFields({
  opportunity: o,
  absoluteUrl,
  render = 'grid',
}: {
  opportunity: Opportunity;
  absoluteUrl: string;
  render?: 'grid' | 'rows' | 'plain';
}) {
  const fields: Array<[string, string, string, boolean]> = [
    ['Source', 'source', o.source, false],
    ['Opportunity ID', 'opportunity_id', o.opportunity_id, false],
    ['Agency / Owner', 'agency', o.agency, false],
    ['State', 'state', o.state, false],
    ['City', 'city', o.city, false],
    ['Project Type', 'project_type', o.project_type, false],
    ['Estimated Value (USD)', 'estimated_value', String(o.estimated_value), false],
    ['Deadline', 'deadline', o.deadline, false],
    ['Posted Date', 'posted_date', o.posted_date, false],
    ['NAICS', 'naics', o.naics, false],
    ['Contact', 'contact_email', o.contact_email, false],
    ['Source Key', 'source_key', o.source_key, false],
    ['Project Start Date', 'project_start_date', o.project_start_date, false],
    ['Project End Date', 'project_end_date', o.project_end_date, false],
    ['Duration (months)', 'duration_months', String(o.duration_months), false],
    ['Required Bond Amount (USD)', 'required_bond_amount', String(o.required_bond_amount), false],
    ['Prequalification Required', 'prequalification_required', o.prequalification_required ? 'true' : 'false', false],
    ['Set-Aside Type', 'set_aside_type', o.set_aside_type, false],
    ['Est. Subcontracted (%)', 'estimated_subcontract_percent', String(o.estimated_subcontract_percent), false],
    ['Required Licenses', 'required_licenses', o.required_licenses, true],
    ['Required Capabilities', 'required_capabilities', o.required_capabilities, true],
    ['Scope', 'scope', o.scope, true],
    ['Source URL', 'source_url', absoluteUrl, true],
    ['Source Path', 'source_path', o.source_path, true],
  ];

  return (
    <div className={`fields fields--${render}`}>
      {fields.map(([label, name, value, wide]) => (
        <div key={name} className={wide ? 'field field--wide' : 'field'}>
          {render !== 'plain' && <span className="field__label">{label}</span>}
          <div data-field={name}>{value}</div>
        </div>
      ))}
    </div>
  );
}

/** Project name, kept separate so each board can place its own heading level. */
export function ProjectName({ value }: { value: string }) {
  // NB: data-field must be the only attribute on this element. Do not add
  // href/class here - wrap it instead, or `data-field="project_name">` stops
  // matching and the title becomes unextractable.
  return <span data-field="project_name">{value}</span>;
}

/** The board's own reference number. */
export function NativeId({ value }: { value: string }) {
  return <span data-field="native_id">{value}</span>;
}
