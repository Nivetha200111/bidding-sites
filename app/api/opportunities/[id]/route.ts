import { NextResponse } from 'next/server';
import { BOARD_KEY } from '@/lib/board';
import { findOpportunity } from '@/lib/opportunities';
import { getBaseUrl } from '@/lib/base-url';
import { JSON_HEADERS } from '@/lib/payload';

export const dynamic = 'force-dynamic';

/** One opportunity from this board, unwrapped. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const opportunity = findOpportunity(BOARD_KEY, id);
  if (!opportunity) {
    return NextResponse.json(
      { error: 'Unknown opportunity', opportunity_id: id },
      { status: 404, headers: JSON_HEADERS },
    );
  }

  const baseUrl = await getBaseUrl();
  return NextResponse.json(
    { ...opportunity, source_url: `${baseUrl}${opportunity.source_path}` },
    { headers: JSON_HEADERS },
  );
}
