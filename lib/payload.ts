import type { Opportunity, OpportunityRecord } from './types';

/**
 * Shape returned by every JSON endpoint.
 *
 * Deliberately shallow: one envelope object with a flat array of records whose
 * values are all strings or numbers. ServiceNow Flow Designer can walk this
 * with the REST step plus Flow Logic "For Each" without any scripting, which is
 * the point of exposing JSON alongside the HTML (developer guide 4.3 / 9.1).
 */
export interface Payload {
  source: string | null;
  source_key: string | null;
  retrieved_at: string;
  count: number;
  opportunities: OpportunityRecord[];
}

export function toPayload(
  opportunities: Opportunity[],
  baseUrl: string,
  source: { name: string; key: string } | null,
): Payload {
  return {
    source: source?.name ?? null,
    source_key: source?.key ?? null,
    retrieved_at: new Date().toISOString(),
    count: opportunities.length,
    opportunities: opportunities.map((o) => ({ ...o, source_url: `${baseUrl}${o.source_path}` })),
  };
}

export const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'Access-Control-Allow-Origin': '*',
};
