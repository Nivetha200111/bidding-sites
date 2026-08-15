import { NextResponse } from 'next/server';
import { BOARD, BOARD_KEY } from '@/lib/board';
import { bySource } from '@/lib/opportunities';
import { getBaseUrl } from '@/lib/base-url';
import { toPayload, JSON_HEADERS } from '@/lib/payload';

export const dynamic = 'force-dynamic';

/**
 * Every opportunity published by this board.
 *
 * Optional filters, all case-insensitive:
 *   ?state=AZ   ?project_type=bridge   ?min_value=5000000
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const baseUrl = await getBaseUrl();

  let results = bySource(BOARD_KEY);

  const state = searchParams.get('state');
  if (state) {
    results = results.filter((o) => o.state.toLowerCase() === state.toLowerCase());
  }

  const projectType = searchParams.get('project_type');
  if (projectType) {
    results = results.filter((o) =>
      o.project_type.toLowerCase().includes(projectType.toLowerCase()),
    );
  }

  const minValue = Number(searchParams.get('min_value'));
  if (Number.isFinite(minValue) && minValue > 0) {
    results = results.filter((o) => o.estimated_value >= minValue);
  }

  return NextResponse.json(toPayload(results, baseUrl, { name: BOARD.name, key: BOARD_KEY }), {
    headers: JSON_HEADERS,
  });
}
