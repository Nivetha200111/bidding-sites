import { SOURCES, isSourceKey } from './sources';
import type { SourceKey, SourceMeta } from './types';

/**
 * Which board this deployment serves.
 *
 * Each board is deployed as its own Vercel project with BOARD set in the
 * project's environment, so every site has its own hostname and knows nothing
 * about the others. Pages read this at request time (they are all dynamic), so
 * a runtime environment variable is enough - no rebuild needed to reassign a
 * deployment to a different board.
 */
export const BOARD_KEY: SourceKey = (() => {
  const raw = process.env.BOARD?.trim();
  if (raw && isSourceKey(raw)) return raw;
  if (raw) {
    throw new Error(
      `BOARD is set to "${raw}", which is not one of: ${Object.keys(SOURCES).join(', ')}`,
    );
  }
  // Local development default.
  return 'state-dot';
})();

export const BOARD: SourceMeta = SOURCES[BOARD_KEY];
