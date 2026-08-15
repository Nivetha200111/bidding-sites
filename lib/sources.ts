import type { SourceKey, SourceMeta } from './types';

/**
 * The four boards.
 *
 * `key` is the stable machine identifier and maps one-to-one onto the real
 * sources these stand in for (sam -> federal, state-dot -> DOT lettings,
 * bidnet -> aggregated state/county/municipal, constructconnect -> commercial).
 * `name` is what goes in the `source` field of every record - a description of
 * the source type rather than a real company name, since these sites are not
 * those companies.
 */
export const SOURCES: Record<SourceKey, SourceMeta> = {
  sam: {
    key: 'sam',
    name: 'Federal Contract Opportunities',
    siteName: 'Federal Solicitation Notices',
    siteShort: 'FSN',
    tagline: 'Search active construction and infrastructure solicitations',
    nativeIdLabel: 'Notice ID',
    solicitationLabel: 'Solicitation Number',
  },
  'state-dot': {
    key: 'state-dot',
    name: 'State DOT Letting',
    siteName: 'State Transportation Letting Board',
    siteShort: 'STLB',
    tagline: 'Advertisement for Bids · Notice to Bidders · Current Lettings',
    nativeIdLabel: 'Project / TRACS No.',
    solicitationLabel: 'Call Order',
  },
  bidnet: {
    key: 'bidnet',
    name: 'Regional Purchasing Network',
    siteName: 'PublicBid Network',
    siteShort: 'PublicBid',
    tagline: 'Open solicitations from state, county and municipal purchasing groups',
    nativeIdLabel: 'Bid Number',
    solicitationLabel: 'Reference',
  },
  constructconnect: {
    key: 'constructconnect',
    name: 'Commercial Project Leads',
    siteName: 'BuildLead Project Intelligence',
    siteShort: 'BuildLead',
    tagline: 'Bidding-stage commercial and industrial projects',
    nativeIdLabel: 'Project ID',
    solicitationLabel: 'Lead Reference',
  },
};

export const SOURCE_KEYS = Object.keys(SOURCES) as SourceKey[];

export function isSourceKey(value: string): value is SourceKey {
  return (SOURCE_KEYS as string[]).includes(value);
}
