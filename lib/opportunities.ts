import type { Opportunity, Seed, SourceKey } from './types';
import { SOURCES } from './sources';
import { STATE_DOT_SEEDS } from './data/state-dot';
import { SAM_SEEDS } from './data/sam';
import { BIDNET_SEEDS } from './data/bidnet';
import { CONSTRUCTCONNECT_SEEDS } from './data/constructconnect';

/**
 * Representative bid opportunities, at least 30 per board.
 *
 * The records are invented, but identifier formats, work descriptions and
 * value bands are modelled on real public postings so the data reads like the
 * kind of board it sits on. Public agencies are named because that is what a
 * real letting board looks like; private owners and general contractors are
 * invented, so no fabricated project is attributed to a real company.
 *
 * The mix is deliberate. Scored against a heavy-civil contractor's profile
 * (highway, paving, aggregate, earthwork, blasting in the western and plains
 * states), each board spreads across strong, partial and poor fits - the weak
 * ones missing on trade, geography, value band, or an already-passed deadline.
 * Without that spread a downstream scoring step has nothing to discriminate
 * between and every record comes back a top match.
 */

const SEEDS: Record<SourceKey, Seed[]> = {
  'state-dot': STATE_DOT_SEEDS,
  sam: SAM_SEEDS,
  bidnet: BIDNET_SEEDS,
  constructconnect: CONSTRUCTCONNECT_SEEDS,
};

/** Every board must publish at least this many records. */
export const MIN_RECORDS_PER_BOARD = 30;

function build(): Opportunity[] {
  const all: Opportunity[] = [];
  const seenIds = new Set<string>();

  for (const key of Object.keys(SEEDS) as SourceKey[]) {
    const seeds = SEEDS[key];

    if (seeds.length < MIN_RECORDS_PER_BOARD) {
      throw new Error(
        `Board "${key}" has ${seeds.length} records, below the ${MIN_RECORDS_PER_BOARD} minimum.`,
      );
    }

    for (const seed of seeds) {
      // opportunity_id must be unique within a board - it is half the dedup
      // key consumers rely on, and a collision would silently drop a record.
      const fingerprint = `${key}::${seed.opportunity_id.toLowerCase()}`;
      if (seenIds.has(fingerprint)) {
        throw new Error(`Duplicate opportunity_id "${seed.opportunity_id}" on board "${key}".`);
      }
      seenIds.add(fingerprint);

      all.push({
        ...seed,
        source: SOURCES[key].name,
        source_key: key,
        // Each board is its own site, so a record's detail page lives at the
        // root of that site rather than under a per-source prefix.
        source_path: `/${seed.opportunity_id}`,
      });
    }
  }

  return all;
}

export const OPPORTUNITIES: Opportunity[] = build();

export function bySource(key: SourceKey): Opportunity[] {
  return OPPORTUNITIES.filter((o) => o.source_key === key);
}

export function findOpportunity(key: SourceKey, id: string): Opportunity | undefined {
  return OPPORTUNITIES.find(
    (o) => o.source_key === key && o.opportunity_id.toLowerCase() === id.toLowerCase(),
  );
}
