import type { Opportunity } from '@/lib/types';

export interface BoardViewProps {
  mode: 'list' | 'detail';
  /** Every record on this board (list mode) or just the one (detail mode). */
  opportunities: Opportunity[];
  baseUrl: string;
}

export function isClosed(deadline: string): boolean {
  const end = new Date(`${deadline}T23:59:59Z`).getTime();
  return Number.isFinite(end) && end < Date.now();
}

export function money(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}

export function compactMoney(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${Math.round(value / 1_000)}K`;
  return `$${value}`;
}

export function totalValue(opportunities: Opportunity[]): number {
  return opportunities.reduce((sum, o) => sum + o.estimated_value, 0);
}
