import { BOARD_KEY } from '@/lib/board';
import { bySource } from '@/lib/opportunities';
import { getBaseUrl } from '@/lib/base-url';
import { BoardSite } from '@/boards';

export default async function BoardHome() {
  const baseUrl = await getBaseUrl();
  return <BoardSite mode="list" opportunities={bySource(BOARD_KEY)} baseUrl={baseUrl} />;
}
