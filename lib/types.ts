export type SourceKey = 'sam' | 'state-dot' | 'bidnet' | 'constructconnect';

/**
 * One bid opportunity.
 *
 * The first block of fields is the contract defined in section 4.2 of the
 * developer guide - every source exposes all of them, with the same names,
 * in the same markup. The second block is optional colour that a real board
 * would carry; ServiceNow can ignore it.
 */
export interface Opportunity {
  // --- Section 4.2 required fields -----------------------------------------
  /** Human-readable board name, e.g. "State DOT". */
  source: string;
  /** Stable machine key for the board, e.g. "state-dot". Dedup key part 1. */
  source_key: SourceKey;
  /** Board-native solicitation identifier. Dedup key part 2. */
  opportunity_id: string;
  project_name: string;
  agency: string;
  /** Two-letter US state code. */
  state: string;
  project_type: string;
  /** Whole US dollars, no separators or symbol. */
  estimated_value: number;
  /** Bid submission deadline, ISO yyyy-mm-dd. */
  deadline: string;
  scope: string;
  /** Semicolon-delimited capability list. */
  required_capabilities: string;

  /**
   * Site-relative detail page path, e.g. "/state-dot/AZDOT-2026-184".
   * The absolute form is emitted as `source_url` at render time, once the
   * deployment origin is known.
   */
  source_path: string;

  // --- Optional context -----------------------------------------------------
  /** Date the notice was published, ISO yyyy-mm-dd. */
  posted_date: string;
  city: string;
  /** The board's own internal reference (TRACS no, CSJ, Notice ID, ...). */
  native_id: string;
  /** NAICS code for the work. */
  naics: string;
  contact_email: string;

  // --- Contract terms -------------------------------------------------------
  /** Expected start date, ISO yyyy-mm-dd. Falls after `deadline`. */
  project_start_date: string;
  /** Expected completion date, ISO yyyy-mm-dd. */
  project_end_date: string;
  /** Expected duration in months. Half-month precision. */
  duration_months: number;
  /** Required bonding amount in whole US dollars. 0 means none required. */
  required_bond_amount: number;
  /** Whether prequalification with the issuing agency is mandatory. */
  prequalification_required: boolean;
  /** Set-aside requirement, or "None". */
  set_aside_type: string;
  /** Required specialty licences, semicolon-delimited. */
  required_licenses: string;
  /** Share of the work expected to be subcontracted, as a percentage. */
  estimated_subcontract_percent: number;
}

/** An opportunity with its absolute source URL resolved. What consumers see. */
export type OpportunityRecord = Opportunity & { source_url: string };

/**
 * A record as authored in the per-board seed files. `source`, `source_key` and
 * `source_path` are derived from which file the record lives in, so they are
 * not written out by hand.
 */
export type Seed = Omit<Opportunity, 'source' | 'source_key' | 'source_path'>;

export interface SourceMeta {
  key: SourceKey;
  /** Value written to the `source` field of every record on this board. */
  name: string;
  /** The board's own name, shown in its masthead and <title>. */
  siteName: string;
  /** Short form used in compact chrome. */
  siteShort: string;
  tagline: string;
  /** Label this board uses for its internal reference number. */
  nativeIdLabel: string;
  /** Label this board uses for the solicitation identifier. */
  solicitationLabel: string;
}
