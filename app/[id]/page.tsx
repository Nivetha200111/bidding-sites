import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BOARD, BOARD_KEY } from '@/lib/board';
import { findOpportunity } from '@/lib/opportunities';
import { getBaseUrl } from '@/lib/base-url';
import { BoardSite } from '@/boards';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const o = findOpportunity(BOARD_KEY, id);
  return {
    title: o ? `${o.opportunity_id} - ${o.project_name}` : `Not found | ${BOARD.siteName}`,
  };
}

export default async function OpportunityDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const opportunity = findOpportunity(BOARD_KEY, id);
  if (!opportunity) notFound();

  const baseUrl = await getBaseUrl();
  return <BoardSite mode="detail" opportunities={[opportunity]} baseUrl={baseUrl} />;
}
