import { BOARD_KEY } from '@/lib/board';
import type { BoardViewProps } from './shared';
import SamBoard from './sam';
import StateDotBoard from './state-dot';
import BidNetBoard from './bidnet';
import BuildLeadBoard from './constructconnect';

const VIEWS = {
  sam: SamBoard,
  'state-dot': StateDotBoard,
  bidnet: BidNetBoard,
  constructconnect: BuildLeadBoard,
} as const;

/** Renders whichever board this deployment is configured to serve. */
export function BoardSite(props: BoardViewProps) {
  const View = VIEWS[BOARD_KEY];
  return <View {...props} />;
}
